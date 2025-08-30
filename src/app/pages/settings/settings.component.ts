import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
  standalone: false,
})
export class SettingsComponent implements OnInit {

  darkMode: boolean = false;
  selectedLang: string = 'en';
  notifications: boolean = true;

  constructor(private translate: TranslateService) { }

  ngOnInit(): void {
    // Supported languages
    this.translate.addLangs(['en', 'pa']);
    this.translate.setDefaultLang('en');

    // Load theme from localStorage
    this.darkMode = localStorage.getItem('theme') === 'dark';
    this.applyTheme();

    // Load language from localStorage
    this.selectedLang = localStorage.getItem('lang') || 'en';
    this.translate.use(this.selectedLang);

    // Load notifications preference
    this.notifications = localStorage.getItem('hrNotifications') !== 'false';
  }

  toggleTheme(): void {
    this.applyTheme();
    localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.darkMode);
  }

  changeLang(): void {
    this.translate.use(this.selectedLang);
    localStorage.setItem('lang', this.selectedLang);
  }

  toggleNotifications(): void {
    localStorage.setItem('hrNotifications', String(this.notifications));
  }
}
