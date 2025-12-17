import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { TambolaGameModule } from './tambola-game/tambola-game.module';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    TambolaGameModule
  ],
  providers: []
})
export class AppModule {}

bootstrapApplication(AppComponent);