import json
import boto3
import os

dynamodb = boto3.resource("dynamodb")
s3 = boto3.client("s3")

table = dynamodb.Table(os.environ["TABLE_NAME"])
bucket = os.environ["BUCKET_NAME"]

def lambda_handler(event, context):

    response = table.scan()

    stories = []

    for item in response.get("Items", []):

        url = s3.generate_presigned_url(
            "get_object",
            Params={
                "Bucket": bucket,
                "Key": item["audioFile"]
            },
            ExpiresIn=3600
        )

        stories.append({
            "storyId": item["storyId"],
            "title": item["title"],
            "voice": item["voice"],
            "status": item["status"],
            "uploadedAt": item["uploadedAt"],
            "audioUrl": url
        })

    return {
        "statusCode": 200,
        "headers": {
            "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json"
        },
        "body": json.dumps(stories)
    }