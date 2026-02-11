import { Component, signal, AfterViewInit, ViewEncapsulation } from '@angular/core';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class App implements AfterViewInit {

  stage = signal<'start' | 'gallery' | 'letter' | 'ring' | 'question'>('start');
  currentPhoto = signal(0);
  accepted = signal(false);

  photos = [
    'fotos/foto1.jpeg',
    'fotos/foto2.jpeg',
    'fotos/foto3.jpeg',
    'fotos/foto4.jpeg',
    'fotos/foto5.jpeg',
    'fotos/foto6.jpeg',
    'fotos/foto7.jpeg',
    'fotos/foto8.jpeg',
    'fotos/foto9.jpeg',
    'fotos/foto10.jpeg',
    'fotos/foto11.jpeg',
    'fotos/foto12.jpeg',
    'fotos/foto13.jpeg',
    'fotos/foto14.jpeg',
    'fotos/foto15.jpeg',
    'fotos/foto16.jpeg',
    'fotos/foto17.jpeg',
    'fotos/foto18.jpeg',
    'fotos/foto19.jpeg',
    'fotos/foto20.jpeg',
    'fotos/foto21.jpeg'
  ];

  ngAfterViewInit() {
    this.startGalaxy();
  }

  startExperience() {
    this.stage.set('gallery');
    this.playMusic();
    this.startGallery();
  }

  startGallery() {
    const interval = setInterval(() => {
      if (this.currentPhoto() < this.photos.length - 1) {
        this.currentPhoto.update(v => v + 1);
      } else {
        clearInterval(interval);

        // Transition to 'letter' stage
        this.stage.set('letter');

        // Automatically transition to 'ring' after 5 seconds to ensure visibility
        setTimeout(() => {
          this.proceedToRing();
        }, 15000); // Increased delay to 5 seconds
      }
    }, 3000);
  }

  proceedToRing() {
    this.stage.set('ring');

    // Automatically transition to 'question' after 5 seconds
    setTimeout(() => {
      this.stage.set('question');
    }, 5000);
  }

  sayYes() {
    this.accepted.set(true);
    confetti({
      particleCount: 300,
      spread: 160,
      origin: { y: 0.6 }
    });
  }

  moveNoButton(event: MouseEvent) {
    const btn = event.target as HTMLElement;
    const x = Math.random() * 400 - 200;
    const y = Math.random() * 400 - 200;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  }

playMusic() {
  const audio = document.getElementById('bgMusic') as HTMLAudioElement;
  audio.volume = 0.6;
  audio.play();
}
  // 🌌 GALAXIA PRO + ESTRELLAS FUGACES
  startGalaxy() {
    const canvas = document.getElementById('galaxy') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = Array.from({ length: 400 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      speed: Math.random() * 0.6
    }));

    const shootingStars: any[] = [];

    setInterval(() => {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: 0,
        length: 200,
        speed: 8
      });
    }, 4000);

    const animate = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'white';
      stars.forEach(star => {
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      shootingStars.forEach((star, i) => {
        ctx.strokeStyle = 'white';
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x + star.length, star.y + star.length);
        ctx.stroke();
        star.y += star.speed;
        star.x += star.speed;

        if (star.y > canvas.height) shootingStars.splice(i, 1);
      });

      requestAnimationFrame(animate);
    };

    animate();
  }
}
