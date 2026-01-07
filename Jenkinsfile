pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/Akshay8137/employee-intranet-portal.git'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t akshay/intranet-frontend:1.0 frontend/'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t akshay/intranet-backend:1.0 backend/'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker-compose down'
                sh 'docker-compose up -d'
            }
        }
    }
}
