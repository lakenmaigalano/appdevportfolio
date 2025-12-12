import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface ProjectsArray {
  title: string;
  description: string;
  link: string;
}



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
 about: string = 'I am an aspiring Computer Science student with a passion for UI/UX design and web development.';

 skills: string[] = ['Angular', 'TypeScript', 'Firebase', 'HTML', 'CSS', 'Bootstrap'];

 contact = {
  email: 'laken@example.com',
  github: 'https://github.com/lakenmaigalano',
 };

 prelims: ProjectsArray[] = [
    {
      title: 'Product Catalog',
      description: 'An online product catalog showcasing various items for sale.',
      link: 'https://lakenmaigalano.github.io/productcatalog/'
    },
    {
      title: 'FG Exam',
      description: 'Final exam project for APPDEV1.',
      link: 'https://lakenmaigalano.github.io/LakenMaiGalano_APPDEV1_FG/'
    }

  ];

  midterms: ProjectsArray[] = [
        {
      title: 'MG Search',
      description: 'Mini Google Search project for APPDEV1.',
      link: 'https://lakenmaigalano.github.io/LAKENMAIGALANO_APPDEV1_MG_SEARCH/'
    },
    {
      title: 'Task Manager',
      description: 'A task management application for organizing and tracking tasks.',
      link: 'https://lakenmaigalano.github.io/Task-Manager/'
    },
    {
      title: 'Task Manager Updated',
      description: 'An updated version of the task management application with enhanced features.',
      link: 'https://lakenmaigalano.github.io/taskmanagerupdated/'
    },
    {
      title: 'Advanced Task Manager',
      description: 'An advanced task manager with added functionalities.',
      link: 'https://lakenmaigalano.github.io/advancedtaskmanager/'
    },
    {
      title: 'Midterms Exam',
      description: 'Midterms exam project for APPDEV2.',
      link: 'https://lakenmaigalano.github.io/midtermsExam/'
    }
  ];

  finals: ProjectsArray[] = [
    {
      title: 'APPDEV Angular with Firebase Demonstration with Student Management System',
      description: 'A demonstration project showcasing Angular connected to Firebase, featuring a student management system with CRUD operations.',
      link: 'https://lakenmaigalano.github.io/LakenMaiGalano_APPDEV1_FG/'
    },
    {
      title: 'Clinic Management System Using Angular and Firebase',
      description: 'A clinic management system built using Angular and Firebase, featuring patient records, appointments, and real-time database synchronization.',
      link: 'https://lakenmaigalano.github.io/galanolab2Finals/'
    },
    {
      title: 'Municipal Disaster Response Information System Using Angular and Firebase Scenario',
      description: 'A disaster response information system built with Angular and Firebase, designed to manage reports, responders, and real-time disaster updates.',
      link: 'https://lakenmaigalano.github.io/LakenMaiGalano_APPDEV1_FG/'
    }

  ];

  get featuredProjects(): ProjectsArray[] {
    const picks: (ProjectsArray | undefined)[] = [this.prelims[0], this.midterms[0], this.finals[0]];
    return picks.filter(Boolean) as ProjectsArray[];
  }


}
