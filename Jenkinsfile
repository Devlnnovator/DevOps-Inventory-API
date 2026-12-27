pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh 'docker rm -f inventory-container || true'
                sh 'docker run -d --restart unless-stopped -p 3000:3000 --name inventory-container inventory-api'
            }
        }
    }
}