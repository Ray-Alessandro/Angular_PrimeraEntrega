import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullNamePipe } from './pipes/full-name/full-name-pipe';
import { FontSizeDirective } from './directives/font-size/font-size.directive';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [FullNamePipe, FontSizeDirective],
  exports: [FullNamePipe, FontSizeDirective]
})
export class SharedModule { }
