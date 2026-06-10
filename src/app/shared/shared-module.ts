import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Button } from './components/button/button';
import { SideBar } from './components/side-bar/side-bar';

@NgModule({
  declarations: [],
  imports: [CommonModule,SideBar,Button],
  exports: [
      Button,
      SideBar
  ]
})

export class SharedModule {}
