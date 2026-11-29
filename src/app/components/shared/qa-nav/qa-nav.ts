import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ProgressService } from '../../../services/progress.service';
import { SUBTOPICS } from '../../../data/subtopics';

interface NavItem { slug: string; label: string; track: boolean; }
interface NavGroup { label: string; items: NavItem[]; }

const GROUPS: NavGroup[] = [
  {
    "label": "Foundations",
    "items": [
      {
        "slug": "qa-fundamentals",
        "label": "QA Fundamentals & SDLC/STLC",
        "track": true
      },
      {
        "slug": "test-case-design",
        "label": "Test Case Design Techniques",
        "track": true
      },
      {
        "slug": "test-planning",
        "label": "Test Planning & Strategy",
        "track": true
      },
      {
        "slug": "requirements-traceability",
        "label": "Requirements & Traceability",
        "track": true
      },
      {
        "slug": "defect-lifecycle",
        "label": "Defect / Bug Lifecycle",
        "track": true
      }
    ]
  },
  {
    "label": "Test Types",
    "items": [
      {
        "slug": "functional-testing",
        "label": "Functional Testing",
        "track": true
      },
      {
        "slug": "regression-testing",
        "label": "Regression Testing",
        "track": true
      },
      {
        "slug": "smoke-sanity",
        "label": "Smoke & Sanity Testing",
        "track": true
      },
      {
        "slug": "exploratory-testing",
        "label": "Exploratory Testing",
        "track": true
      },
      {
        "slug": "usability-testing",
        "label": "Usability Testing",
        "track": true
      },
      {
        "slug": "accessibility-testing",
        "label": "Accessibility Testing for QA",
        "track": true
      },
      {
        "slug": "cross-browser",
        "label": "Cross-Browser & Cross-Device Testing",
        "track": true
      },
      {
        "slug": "mobile-testing",
        "label": "Mobile App Testing",
        "track": true
      }
    ]
  },
  {
    "label": "Automation",
    "items": [
      {
        "slug": "automation-fundamentals",
        "label": "Test Automation Fundamentals",
        "track": true
      },
      {
        "slug": "selenium",
        "label": "Selenium WebDriver",
        "track": true
      },
      {
        "slug": "playwright-cypress-qa",
        "label": "Playwright & Cypress for QA",
        "track": true
      },
      {
        "slug": "api-testing-qa",
        "label": "API Testing for QA",
        "track": true
      },
      {
        "slug": "framework-design",
        "label": "Automation Framework Design",
        "track": true
      }
    ]
  },
  {
    "label": "Non-Functional & Process",
    "items": [
      {
        "slug": "performance-testing-qa",
        "label": "Performance & Load Testing for QA",
        "track": true
      },
      {
        "slug": "security-testing-qa",
        "label": "Security Testing Basics for QA",
        "track": true
      },
      {
        "slug": "agile-testing",
        "label": "Agile & Scrum Testing",
        "track": true
      },
      {
        "slug": "test-management",
        "label": "Test Management & Metrics",
        "track": true
      }
    ]
  },
  {
    "label": "Reference",
    "items": [
      {
        "slug": "cheatsheet",
        "label": "QA Cheat Sheet",
        "track": false
      },
      {
        "slug": "interview-prep",
        "label": "QA Interview Prep",
        "track": false
      }
    ]
  }
];

@Component({
  selector: 'app-qa-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a routerLink="/qa" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-home-link">
      <span class="nl-text">🏠 QA Engineering Home</span>
    </a>
    @for (g of groups; track g.label) {
      <div class="nav-group">
        <p class="nav-group-label">{{ g.label }}</p>
        @for (item of g.items; track item.slug) {
          <a [routerLink]="'/qa/' + item.slug" routerLinkActive="active"><span class="nl-text">{{ item.label }}</span>@if (item.track && p.isDone('qa-' + item.slug)) {<span class="nl-done">✓</span>}@if (subtopicsOf(subKey(item.slug))) {<button type="button" class="nav-subtopics-toggle" [class.open]="isSubtopicsExpanded(subKey(item.slug))" (click)="toggleSubtopics(subKey(item.slug), $event)" aria-label="Toggle subtopics">›</button>}</a>
          @if (subtopicsOf(subKey(item.slug)); as subs) {
            @if (isSubtopicsExpanded(subKey(item.slug))) {
              <div class="nav-subtopics">
                @for (sub of subs; track sub.route) {
                  <a [routerLink]="sub.route" routerLinkActive="active" class="nav-subtopic-link">{{ sub.label }}</a>
                }
              </div>
            }
          }
        }
      </div>
    }
  `,
})
export class QaNavComponent {
  p = inject(ProgressService);
  groups = GROUPS;
  private router = inject(Router);
  private expandedTopics = signal<Set<string>>(new Set());

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.autoExpandForCurrentUrl());
    this.autoExpandForCurrentUrl();
  }

  // SUBTOPICS is one flat map shared by every hub. Topic slugs that collide with another
  // hub's key are stored hub-prefixed ('qa-<slug>'); every other slug is stored bare.
  subKey(slug: string): string {
    return SUBTOPICS['qa-' + slug] ? 'qa-' + slug : slug;
  }

  private autoExpandForCurrentUrl(): void {
    const url = this.router.url.split('?')[0];
    for (const [slug, subs] of Object.entries(SUBTOPICS)) {
      if (subs.some(s => s.route === url)) {
        this.expandedTopics.update(set => new Set(set).add(slug));
      }
    }
  }

  subtopicsOf(slug: string) {
    const subs = SUBTOPICS[slug] ?? null;
    return subs && subs.length && subs[0].route.startsWith('/qa/') ? subs : null;
  }

  isSubtopicsExpanded(slug: string): boolean {
    return this.expandedTopics().has(slug);
  }

  toggleSubtopics(slug: string, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.expandedTopics.update(set => {
      const next = new Set(set);
      if (next.has(slug)) next.delete(slug); else next.add(slug);
      return next;
    });
  }
}
