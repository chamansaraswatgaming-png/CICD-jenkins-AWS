node {
    def appDir = '/var/www/nextjs-app'

    stage('clean Workspace') {
       echo "Cleaning workspace..."
        deleteDir()
    }

    stage('Clone Repository') {
        echo "Cloning repository..."
        git (
            branch: 'main',
            url: "https://github.com/chamansaraswatgaming-png/CICD-jenkins-AWS"
        )
    }
    stage('Deploy to AWS') {
        echo "Deploying to AWS..."
        sh """
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}
            rsync -av --delete --exclude='.git' --exclude='node_modules' ./ ${appDir}/
            cd ${appDir}
            sudo npm install
            sudo npm run build
            sudo fuser -k 3000/tcp || true
            npm run start 
        """
        echo "Deployment completed successfully."
        echo "Application is running on port 3000."
        echo "You can access the application at http://<your-server-ip>:3000"
    }
}