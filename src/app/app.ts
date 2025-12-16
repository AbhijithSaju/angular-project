import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  Collegename="Amal Jyothi"

  person={
    name:"Abhijith",
    email:"abhijithsaju@gmail.com",
    phn:"7593919951"
  }
  protected readonly title = signal('newproject');
}
