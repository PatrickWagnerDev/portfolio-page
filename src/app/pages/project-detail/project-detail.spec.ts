import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { stubBrowserApis, TEST_PROVIDERS } from '../../testing/test-setup';
import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  let fixture: ComponentFixture<ProjectDetail>;
  let element: HTMLElement;

  beforeEach(async () => {
    stubBrowserApis();
    await TestBed.configureTestingModule({ imports: [ProjectDetail], providers: TEST_PROVIDERS }).compileComponents();
    fixture = TestBed.createComponent(ProjectDetail);
    fixture.componentRef.setInput('id', 'join');
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the project title', () => {
    expect(element.querySelector('.project-name')?.textContent).toContain('Join');
  });

  it('should link back to the project section and on to the next project', () => {
    expect(element.querySelector('.back-link')?.getAttribute('href')).toBe('/#projects-section');
    expect(element.querySelector('.next-link')?.getAttribute('href')).toBe('/project/the-last-spellbound');
  });

  it('should not show the coming soon banner for a finished project', () => {
    expect(element.querySelector('.coming-soon-banner')).toBeNull();
  });

  it('should open the next project without moving the scroll position', () => {
    const NAVIGATE_SPY = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    element.querySelector<HTMLAnchorElement>('.next-link')?.click();
    expect(NAVIGATE_SPY).toHaveBeenCalledWith(['/project', 'the-last-spellbound'], { scroll: 'manual' });
  });

  it('should render one icon for each technology', () => {
    expect(element.querySelectorAll('.technology-item').length).toBe(5);
  });
});
