import { Component } from '@angular/core';
import { HeroLanding } from "../../organisms/hero-landing/hero-landing";
import { InfoSection } from "../../organisms/info-section/info-section";

@Component({
  selector: 'app-home',
  imports: [HeroLanding, InfoSection],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
