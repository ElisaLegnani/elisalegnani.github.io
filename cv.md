---
layout: page
title: Curriculum Vitae
permalink: /cv/
---

<a href="https://drive.google.com/file/d/1lGkTu8-0qMIZlcMdOxEq4aDFdF33IFHC/view?usp=drive_link" class="button cv-pdf-button" target="_blank" rel="noopener noreferrer">View PDF →</a>

## Skills

<div class="cv-skills">
  {% for skill in site.data.cv.skills %}
  <span>{{ skill }}</span>
  {% endfor %}
</div>

## Work experience

{% include cv/timeline.html entries=site.data.cv.experience %}

## Education

{% include cv/timeline.html entries=site.data.cv.education %}

## Publications

<div class="cv-profile-links">
  <span>Full list:</span>
  <a href="https://orcid.org/0000-0001-7079-3796" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/ORCID-0000--0001--7079--3796-A6CE39?style=flat&logo=orcid&logoColor=white" alt="ORCID iD 0000-0001-7079-3796">
  </a>
  <a href="https://scholar.google.com/citations?hl=en&user=_tSuMA4AAAAJ" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Google%20Scholar-Profile-4285F4?style=flat&logo=googlescholar&logoColor=white" alt="Google Scholar profile search for Elisa Legnani">
  </a>
  <a href="https://scixplorer.org/search?ads_compat=1&fromADS=True&p=1&q=author%3A%22elisa+legnani%22&sort=date+desc&d=astrophysics" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/NASA%20ADS-Publications-1f4e79?style=flat" alt="NASA ADS publications by Elisa Legnani">
  </a>
</div>

{% include cv/publications.html entries=site.data.cv.papers %}


## Selected talks

{% include cv/talks.html entries=site.data.cv.talks %}
