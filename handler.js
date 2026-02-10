const crypto = require("crypto");

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  ScanCommand
} = require("@aws-sdk/lib-dynamodb");

const { SecretsManagerClient, GetSecretValueCommand } =
  require("@aws-sdk/client-secrets-manager");

const TABLE_NAME = process.env.USERS_TABLE;

const dbClient = DynamoDBDocumentClient.from(
  new DynamoDBClient({ region: "ap-south-1" })
);

const secretsClient = new SecretsManagerClient({
  region: "ap-south-1"
});

async function getSecret() {
  const data = await secretsClient.send(
    new GetSecretValueCommand({
      SecretId: "mini-project/secret"
    })
  );
  return JSON.parse(data.SecretString);
}

module.exports.createUser = async (event) => {
  try {
    if (!event.body) {
      throw new Error("Missing request body");
    }

    const body = JSON.parse(event.body);

    await getSecret();

    const user = {
      id: crypto.randomUUID(),
      name: body.name,
      email: body.email,
      createdAt: new Date().toISOString()
    };

    await dbClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: user
      })
    );

    return {
      statusCode: 201,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "User created",
        user
      })
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: err.message })
    };
  }
};

module.exports.getUser = async (event) => {
  try {
    const id = event.pathParameters.id;

    const result = await dbClient.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { id }
      })
    );

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.Item || {})
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};

module.exports.listUsers = async () => {
  try {
    const result = await dbClient.send(
      new ScanCommand({ TableName: TABLE_NAME })
    );

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.Items)
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};

