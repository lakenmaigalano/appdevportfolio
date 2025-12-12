import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProjectsArray {
  title: string;
  description: string;
  link: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
    prelims: ProjectsArray[] = [
    {
      title: 'Personal Portfolio',
      description: 'A personal portfolio website showcasing my projects and skills.',
      link: 'https://lakenmaigalano.github.io/portfolio/'

    },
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

  ngOnInit(): void {}

}
