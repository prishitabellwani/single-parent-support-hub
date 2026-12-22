import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="admin-page">
      <section class="admin-heading">
        <span class="eyebrow">EKTA ADMIN WORKSPACE</span>
        <h1>Manage the Ekta community.</h1>
        <p>Monitor activity, review content and manage directory trust.</p>
        <button class="refresh-btn" (click)="loadDashboard()">
          Refresh dashboard
        </button>
      </section>

      <p class="message" *ngIf="message">{{ message }}</p>
      <p class="error" *ngIf="error">{{ error }}</p>
      <p *ngIf="loading">Loading dashboard...</p>

      <section class="stats-grid" *ngIf="stats">
        <article class="stat-card">
          <span>Total members</span>
          <strong>{{ stats.users }}</strong>
        </article>
        <article class="stat-card">
          <span>Published posts</span>
          <strong>{{ stats.posts }}</strong>
        </article>
        <article class="stat-card">
          <span>Active jobs</span>
          <strong>{{ stats.jobs }}</strong>
        </article>
        <article class="stat-card">
          <span>Published resources</span>
          <strong>{{ stats.resources }}</strong>
        </article>
        <article class="stat-card">
          <span>Childcare listings</span>
          <strong>{{ stats.childcare }}</strong>
        </article>
      </section>

      <section class="admin-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">COMMUNITY SAFETY</span>
            <h2>Community posts</h2>
          </div>
        </div>

        <article class="admin-item" *ngFor="let post of posts">
          <div class="item-content">
            <strong>{{ post.author }}</strong>
            <p>{{ post.content }}</p>
            <small>Status: {{ post.status }}</small>
          </div>

          <div class="actions">
            <button (click)="updatePost(post.id, 'published')">
              Publish
            </button>
            <button (click)="updatePost(post.id, 'hidden')">
              Hide
            </button>
            <button class="danger"
              (click)="updatePost(post.id, 'removed')">
              Remove
            </button>
          </div>
        </article>

        <p *ngIf="!posts.length && !loading">No community posts found.</p>
      </section>

      <section class="admin-section">
        <span class="eyebrow">CONTENT QUALITY</span>
        <h2>Resource management</h2>

        <article class="admin-item" *ngFor="let resource of resources">
          <div class="item-content">
            <strong>{{ resource.title }}</strong>
            <p>{{ resource.category }}</p>
            <small>
              Status: {{ resource.status }}
              · Verification: {{ resource.verification_status }}
            </small>
          </div>

          <div class="actions">
            <button (click)="updateResource(resource.id, 'published')">
              Publish
            </button>
            <button (click)="updateResource(resource.id, 'hidden')">
              Hide
            </button>
            <button (click)="updateResource(resource.id, 'draft')">
              Move to draft
            </button>
          </div>
        </article>

        <p *ngIf="!resources.length && !loading">No resources found.</p>
      </section>

      <section class="admin-section">
        <span class="eyebrow">DIRECTORY TRUST</span>
        <h2>Childcare providers</h2>

        <article class="admin-item" *ngFor="let provider of childcare">
          <div class="item-content">
            <strong>{{ provider.name }}</strong>
            <p>{{ provider.area }} · {{ provider.care_type }}</p>
            <small>
              Verification: {{ provider.verification_status }}
            </small>
          </div>

          <div class="actions">
            <button (click)="updateChildcare(provider.id, 'verified')">
              Verify
            </button>
            <button (click)="updateChildcare(provider.id, 'pending')">
              Mark pending
            </button>
            <button class="danger"
              (click)="updateChildcare(provider.id, 'unverified')">
              Unverify
            </button>
          </div>
        </article>

        <p *ngIf="!childcare.length && !loading">
          No childcare providers found.
        </p>
      </section>
    </main>
  `,
  styles: [`
    .admin-page {
      max-width: 1180px;
      margin: 0 auto;
      padding: 65px 24px 90px;
      color: #244b43;
    }

    .admin-heading {
      margin-bottom: 35px;
    }

    .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      color: #557568;
    }

    h1 {
      font-family: Georgia, serif;
      font-size: clamp(35px, 5vw, 58px);
      margin: 15px 0;
    }

    h2 {
      font-family: Georgia, serif;
      font-size: 27px;
      margin: 10px 0 22px;
    }

    .refresh-btn, .actions button {
      border: 0;
      border-radius: 7px;
      background: #244b43;
      color: white;
      padding: 10px 15px;
      cursor: pointer;
      margin: 4px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 16px;
      margin: 30px 0 45px;
    }

    .stat-card, .admin-item {
      background: #fff;
      border: 1px solid #e7e2d9;
      border-radius: 12px;
      padding: 22px;
    }

    .stat-card span {
      display: block;
      color: #777;
      font-size: 13px;
    }

    .stat-card strong {
      display: block;
      font-size: 32px;
      margin-top: 10px;
    }

    .admin-section {
      margin-top: 38px;
    }

    .admin-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      margin: 12px 0;
    }

    .item-content {
      min-width: 0;
    }

    .item-content p {
      color: #666;
      overflow-wrap: anywhere;
    }

    .item-content small {
      color: #777;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .actions .danger {
      background: #a34f43;
    }

    .message {
      color: #27664c;
    }

    .error {
      color: #b33b32;
    }

    @media (max-width: 700px) {
      .admin-item {
        align-items: flex-start;
        flex-direction: column;
      }

      .actions {
        justify-content: flex-start;
      }
    }
  `]
})
export class AdminPage implements OnInit {
  private api = inject(ApiService);

  stats: any = null;
  posts: any[] = [];
  resources: any[] = [];
  childcare: any[] = [];

  loading = false;
  message = '';
  error = '';

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = '';
    this.message = '';

    this.api.get('/admin/overview').subscribe({
      next: (response: any) => {
        this.stats = response.stats;
        this.posts = response.posts || [];
        this.resources = response.resources || [];
        this.childcare = response.childcare || [];
        this.loading = false;
      },
      error: (err: any) => {
        this.error = err.error?.message ||
          'Could not load dashboard. Check your admin login and backend.';
        this.loading = false;
      }
    });
  }

  updatePost(id: number, status: string): void {
    this.api.patch(`/admin/posts/${id}`, { status }).subscribe({
      next: () => {
        this.message = 'Community post updated.';
        this.loadDashboard();
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Could not update post.';
      }
    });
  }

  updateResource(id: number, status: string): void {
    this.api.patch(`/admin/resources/${id}`, { status }).subscribe({
      next: () => {
        this.message = 'Resource updated.';
        this.loadDashboard();
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Could not update resource.';
      }
    });
  }

  updateChildcare(id: number, verification_status: string): void {
    this.api.patch(`/admin/childcare/${id}`, {
      verification_status
    }).subscribe({
      next: () => {
        this.message = 'Childcare verification updated.';
        this.loadDashboard();
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Could not update provider.';
      }
    });
  }
}