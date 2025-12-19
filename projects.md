---
layout: default
title: Projects
---

<h1>My Projects</h1>
<p class="lead">Here are some of the projects I've worked on.</p>

<div class="row">
  {% for project in site.projects %}
    <div class="col-md-6">
      <div class="card project-card">
        {% if project.image %}
          <img src="{{ project.image }}" class="card-img-top" alt="{{ project.title }}">
        {% endif %}
        <div class="card-body">
          <h5 class="card-title">{{ project.title }}</h5>
          <p class="card-text">{{ project.description }}</p>
          <a href="{{ project.url }}" class="btn btn-primary">View Project</a>
        </div>
      </div>
    </div>
  {% endfor %}
</div>
