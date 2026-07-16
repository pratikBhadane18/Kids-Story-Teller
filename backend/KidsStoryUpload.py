import json
import boto3
import uuid
import os
from datetime import datetime

s3 = boto3.client("s3")

BUCKET = os.environ["BUCKET_NAME"]

def lambda_handler(event, context):

    try:

        body = json.loads(event["body"])

        title = body["title"]
        story = body["story"]

        story_id = str(uuid.uuid4())

        filename = f"stories/{story_id}.txt"

        s3.put_object(
            Bucket=BUCKET,
            Key=filename,
            Body=story.encode("utf-8"),
            ContentType="text/plain",
            Metadata={
                "title": title
            }
        )

        return {
            "statusCode": 200,
            "headers": {
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps({
                "message": "Story uploaded successfully",
                "storyId": story_id,
                "title": title
            })
        }

    except Exception as e:

        return {
            "statusCode": 500,
            "headers": {
                "Access-Control-Allow-Origin": "*"
            },
            "body": json.dumps({
                "error": str(e)
            })
        }