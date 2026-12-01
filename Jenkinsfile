// Jenkinsfile — Pipeline CI/CD, DataOps, MLOps, AgentOps & DevSecOps
// Projet : Jannat Bloudan (Next.js 16 + Supabase/PostgreSQL + 5 Microservices Fastify)
// Aligné sur .github/workflows/ci-cd.yml pour garantir la reproductibilité locale & CI.

pipeline {
  agent any

  options {
    disableConcurrentBuilds()
    timestamps()
    timeout(time: 30, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '10'))
  }

  environment {
    CI = 'true'
    NODE_ENV = 'test'
    NEXT_TELEMETRY_DISABLED = '1'
    NEXT_PUBLIC_SUPABASE_URL = credentials('jannat-supabase-url-optional')
    NEXT_PUBLIC_SUPABASE_ANON_KEY = credentials('jannat-supabase-anon-optional')
  }

  stages {
    stage('1. Checkout & Environment Check') {
      steps {
        checkout scm
        script {
          if (isUnix()) {
            sh 'node -v && npm -v'
          } else {
            bat 'node -v && npm -v'
          }
        }
      }
    }

    stage('2. Reproducible Dependencies Install') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm ci --prefer-offline --no-audit'
          } else {
            bat 'npm ci --prefer-offline --no-audit'
          }
        }
      }
    }

    stage('3. Static Analysis & TypeScript Check') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run typecheck'
          } else {
            bat 'npm run typecheck'
          }
        }
      }
    }

    stage('4. DevSecOps Security, Financial Integrity & SBOM Gate') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run test:devsecops'
            sh 'npm run test:financial'
            sh 'npm run test:security'
            sh 'npm run security:sbom'
          } else {
            bat 'npm run test:devsecops'
            bat 'npm run test:financial'
            bat 'npm run test:security'
            bat 'npm run security:sbom'
          }
        }
      }
    }

    stage('5. Business, BI, DataOps, MLOps & AgentOps Tests') {
      steps {
        script {
          def cmds = [
            'npm run test:tax',
            'npm run test:invoice-remaining',
            'npm run test:prep-ticket',
            'npm run test:menu-i18n',
            'npm run test:bi',
            'npm run test:ops',
            'npm run test:dataops',
            'npm run test:mlops',
            'npm run test:agentops'
          ]
          for (cmd in cmds) {
            if (isUnix()) {
              sh cmd
            } else {
              bat cmd
            }
          }
        }
      }
    }

    stage('6. Frontend Production Build (Next.js)') {
      environment {
        NODE_ENV = 'production'
        NEXT_PUBLIC_SUPABASE_URL = 'https://placeholder.supabase.co'
        NEXT_PUBLIC_SUPABASE_ANON_KEY = 'placeholder-anon-key'
      }
      steps {
        script {
          if (isUnix()) {
            sh 'npm run build'
          } else {
            bat 'npm run build'
          }
        }
      }
    }

    stage('7. Microservices Build & Live Fault-Isolation') {
      steps {
        script {
          def services = ['api-gateway', 'auth-service', 'menu-service', 'order-service', 'reservation-service']
          for (svc in services) {
            dir("services/${svc}") {
              if (isUnix()) {
                sh 'npm ci --prefer-offline --no-audit && npm run build'
              } else {
                bat 'npm ci --prefer-offline --no-audit && npm run build'
              }
            }
          }
          if (isUnix()) {
            sh 'npm run test:microservices:fault'
          } else {
            bat 'npm run test:microservices:fault'
          }
        }
      }
    }

    stage('8. Docker Compose & Infrastructure Validation') {
      steps {
        script {
          if (isUnix()) {
            sh 'docker compose --env-file .env.microservices.example config > /dev/null'
            sh 'docker compose -f docker-compose.prod.yml --env-file .env.production.microservices.example config > /dev/null'
          } else {
            bat 'docker compose --env-file .env.microservices.example config > NUL'
            bat 'docker compose -f docker-compose.prod.yml --env-file .env.production.microservices.example config > NUL'
          }
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'docs/final-validation/*.md, infrastructure/dataops/pipeline.config.json', allowEmptyArchive: true
    }
    success {
      echo 'Pipeline Jannat Bloudan CI/CD + DataOps + MLOps + AgentOps + DevSecOps : SUCCES.'
    }
    failure {
      echo 'Pipeline en echec : verifier le stage bloque (TypeCheck, DevSecOps, Tests ou Build).'
    }
  }
}
