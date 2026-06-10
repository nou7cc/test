import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from './shared/components/button/button';
import { SideBar } from './shared/components/side-bar/side-bar';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Button, SideBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
