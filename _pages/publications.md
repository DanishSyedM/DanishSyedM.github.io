---
layout: page
permalink: /publications/
title: research
description: Papers, their materials, and the story behind each one
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<div class="section-head"><h2>Publications</h2></div>

<!--
  One card per entry in _bibliography/papers.bib, newest first.
  A card opens the paper's page when _papers/ has one for it (journey + materials),
  otherwise the paper's own link.
-->
<div class="paper-cards">
{% bibliography --template paper_card --group_by none %}
</div>

