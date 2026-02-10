This project demonstrates the implementation of a serverless REST API using AWS Lambda and API Gateway, with DynamoDB as a fully serverless database.
The infrastructure is defined using the Serverless Framework and deployed via CloudFormation, with secure configuration handled through AWS Secrets Manager and logging through CloudWatch.

📝 Deployment Procedure

Follow the steps below to set up and deploy the project locally.

1️⃣ Clone the Repository
git clone https://github.com/aayushrai23/serverless-mini-project.git
cd serverless-mini-project

2️⃣ Install Dependencies

Ensure Node.js 18.x is installed.

npm install

3️⃣ Install Serverless Framework
npm install -g serverless


Verify installation:

serverless --version

4️⃣ Configure AWS Credentials

Configure AWS CLI with an IAM user that has required permissions.

aws configure


Provide:

AWS Access Key ID

AWS Secret Access Key

Default region: ap-south-1

Output format: json

Verify access:

aws sts get-caller-identity

5️⃣ Create Required Secret (AWS Secrets Manager)

Create the secret used by the application:

aws secretsmanager create-secret \
  --name mini-project/secret \
  --secret-string '{"API_KEY":"example-secret"}' \
  --region ap-south-1

6️⃣ Deploy the Application

Deploy the serverless stack using Serverless Framework:

serverless deploy


This command will:

Create AWS Lambda functions

Create API Gateway endpoints

Create DynamoDB table

Configure CloudWatch logging

7️⃣ Test the API
Create User
curl -X POST \
  https://<API_ID>.execute-api.ap-south-1.amazonaws.com/dev/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Aayush","email":"aayush@test.com"}'

List Users
curl https://<API_ID>.execute-api.ap-south-1.amazonaws.com/dev/users

8️⃣ View Logs

To view Lambda logs:

serverless logs -f createUser

9️⃣ Cleanup Resources

To remove all deployed AWS resources:

serverless remove

📌 Notes

All infrastructure is defined in serverless.yml

No RDS or EC2 resources are used

DynamoDB is used as a fully serverless database

Secrets are securely managed via AWS Secrets Manager
