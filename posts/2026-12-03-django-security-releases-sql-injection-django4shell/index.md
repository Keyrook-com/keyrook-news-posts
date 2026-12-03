---
title: "Django fixes seven flaws, including a SQL injection and a third GeoDjango file-write patch"
summary: "Django shipped 6.1.4, 6.0.11 and 5.2.20 on 2 December 2026, fixing seven flaws led by a 9.8 SQL injection and an 8.8 GeoDjango file write. Upgrade now."
date: 2026-12-03T00:10:00Z
section: patch-notes
tags: [django, python, web-frameworks, sql-injection]
layout: feature
accent: green
kicker: "Patch now"
points:
  - "Django 6.1.4, 6.0.11 and 5.2.20 close seven security flaws disclosed on 2 December."
  - "The worst is a SQL injection in range and in lookups, scored 9.8."
  - "A GeoDjango file-write flaw dubbed Django4Shell can lead to code execution."
  - "Upgrade, then clear any caches if you use Django's cache middleware."
cves:
  - id: CVE-2026-132092
    affects: "Django"
    cvss: 9.8
  - id: CVE-2026-124827
    affects: "Django, GeoDjango RasterField"
    cvss: 8.8
  - id: CVE-2026-115868
    affects: "Django"
    cvss: 6.1
  - id: CVE-2026-132809
    affects: "Django, GeoDjango OGRGeometry"
    cvss: 5.3
  - id: CVE-2026-125673
    affects: "Django"
    cvss: 3.7
  - id: CVE-2026-119642
    affects: "Django admin"
    cvss: 2.7
  - id: CVE-2026-127929
    affects: "Django admin"
    cvss: 2.7
affects:
  - name: "Django"
    logo: "django"
image:
  file: "django-logo.png"
  alt: "The Django logo"
  caption: "Image: Django Software Foundation"
sources:
  - url: https://www.djangoproject.com/weblog/2026/dec/02/security-releases/
    title: "Django security releases issued: 6.1.4, 6.0.11, and 5.2.20"
    publisher: "Django"
  - url: https://orca.security/resources/research/django4shell-cve-2026-124827-critical-geodjango-rasterfield-flaw-enables-remote-code-execution/
    title: "Django4Shell (CVE-2026-124827): GeoDjango RCE Flaw"
    publisher: "Orca Security"
related: [security]
---

Django has shipped three security releases at once — 6.1.4, 6.0.11 and 5.2.20 — closing seven flaws the project disclosed on 2 December 2026. Two are rated high, and one of them is the third patch in four months for the same GeoDjango code path. Anyone running Django should upgrade in the next deployment; projects that use GeoDjango raster fields should treat it as urgent.

```stats
wide: true
items:
  - value: "7"
    label: "Flaws fixed"
    tone: green
  - value: "9.8"
    label: "Highest NVD score"
    tone: red
  - value: "2"
    label: "Rated high by Django"
    tone: yellow
  - value: "3"
    label: "Supported series patched"
    tone: blue
```

## The SQL injection: CVE-2026-132092, scored 9.8

The most severe flaw sits in the ORM itself. Django's `range` and `in` lookups could be turned into SQL injection when a query involved aliases or key transforms containing percent signs. The `range` case needed more than two values on the right-hand side; the `in` case needed a two-sided transform. Both conditions are narrow, but the result of hitting them is database code running with the application's own privileges.

The fix tightens the `range` lookup so it accepts exactly two right-hand-side values. Django notes that percent signs in column aliases and key transforms were already deprecated in Django 6.0 and are scheduled for removal in Django 2028 — a sign that this corner of the query builder is being closed for good.

## Django4Shell: CVE-2026-124827, scored 8.8

The second high-severity flaw is the one researchers have dubbed Django4Shell. It lives in GeoDjango, the mapping extension that ships with Django, in the `RasterField` model field used to store raster images in PostGIS.

Assigning a raster definition to a `RasterField` with a user-controlled `name` and a non-default GDAL driver could make GDAL write a file to a location chosen by the attacker. Depending on the driver, that write can become code execution on the server. The researcher's write-up describes the chain ending with a startup file dropped where Python reads it at launch.

What makes this flaw dangerous in practice is how easily it is reached. `RasterField` falls back to an ordinary text form field, so the Django admin, model forms and writable serializers all accept a raster definition as text by default. The file is created while Django validates the form, before anything is saved. Geometry fields such as `PointField` are not affected, and `RasterField` only exists on PostGIS — so most Django projects are untouched, but GeoDjango projects with raster fields are exposed.

The fix changes `RasterField` in two ways: it now defaults to not editable, so it no longer appears in model forms unless explicitly included, and assigning a dictionary or JSON string that names a non-default driver now raises an error. Trusted raster values should be wrapped in `GDALRaster` to show they are intentional. Django also warns that request forgery is still possible if untrusted input is assigned to the field, so raster input needs validation before it reaches the model.

```timeline
title: "The third fix for the same GDAL path"
items:
  - date: "4 Aug 2026"
    title: "CVE-2026-15307 fixed in spatial lookups"
    body: "Django stopped spatial lookups passing raster definitions to GDAL, but left model field assignment open."
  - date: "Oct 2026"
    title: "CVE-2026-87890 patched the same area"
    body: "A second fix for the raster code path, which also proved incomplete."
  - date: "2 Dec 2026"
    title: "CVE-2026-124827 closes the assignment path"
    body: "The December release finally covers the route the August fix deliberately left open."
```

## The other five flaws

The remaining five are lower severity, but two deserve attention from anyone running the affected features:

- **CVE-2026-115868 (6.1):** a cross-site scripting flaw in the `truncatechars_html` template filter and the `Truncator.chars()` method with HTML enabled. It triggers when input text happens to be exactly the truncation length and the result is rendered inside an HTML attribute.
- **CVE-2026-125673 (3.7):** a cache poisoning flaw. The cache middleware and the `cache_page` decorator relied on a URL builder that stripped `.` and `..` segments from request paths, so cached responses could be served for the wrong addresses. After upgrading, clear any caches that may hold poisoned entries — the fix does not invalidate them.
- **CVE-2026-132809 (5.3):** a heap buffer overflow in `OGRGeometry.wkb` for geometries larger than 4GB on 64-bit systems, which could crash the process. The `hex` and `geos` properties and pickling were affected too.
- **CVE-2026-119642 (2.7):** the admin changelist let staff users with view permission enumerate data from models whose custom `OneToOneField` is the primary key, by putting the `pk` alias in the query string. Models using multi-table inheritance were affected by default.
- **CVE-2026-127929 (2.7):** a similar admin changelist leak through reverse relations, a variant of a flaw first fixed in 2010 that came back in Django 5.0.3.

```chart
type: hbar
title: "The seven flaws by NVD score"
unit: "CVSS"
source: "NVD"
labels: ["CVE-2026-132092", "CVE-2026-124827", "CVE-2026-115868", "CVE-2026-132809", "CVE-2026-125673", "CVE-2026-119642", "CVE-2026-127929"]
series:
  - name: "NVD score"
    values: [9.8, 8.8, 6.1, 5.3, 3.7, 2.7, 2.7]
```

## How to update

```steps
title: "Update Django"
items:
  - title: "Check your version"
    body: "Run `python -m django --version` to see which supported series you are on: 6.1, 6.0 or 5.2."
  - title: "Install the patched release"
    body: "Upgrade to 6.1.4, 6.0.11 or 5.2.20 to match your series, for example `pip install -U \"Django==6.1.4\"`, then deploy as usual."
  - title: "Clear affected caches"
    body: "If you use Django's cache middleware or cache_page, clear caches that may hold poisoned entries from CVE-2026-125673."
  - title: "Review GeoDjango forms"
    body: "If you use RasterField, check which forms and serializers accept raster definitions, and wrap trusted values in GDALRaster."
```

```callout
tone: yellow
title: "GeoDjango users should move first"
body: |
  The Django4Shell flaw needs a specific stack — GeoDjango on PostGIS, a `RasterField`, and untrusted input reaching it — but where that stack exists, the path from a web form to a file on the server is short. Upgrade before the next deployment, and validate raster input at the boundary.
```

The patches are also applied to Django's main branch. Older unsupported series such as 5.1, 5.0 and 4.2 were not evaluated and may still be affected; the only supported route is to move to a patched release.
