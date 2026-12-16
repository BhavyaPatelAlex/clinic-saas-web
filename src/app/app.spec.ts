import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Status } from './status';

describe('Service status', () => {
  it('recovers from an API failure on retry', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Status);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const button = page.querySelector('button')!;
    expect(button.disabled).toBe(true);
    http.expectOne('/health').flush('', { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(page.textContent).toContain('Unavailable');
    button.click();
    http.expectOne('/health').flush('Healthy');
    fixture.detectChanges();
    expect(page.textContent).toContain('Online');
    http.verify();
  });
});
