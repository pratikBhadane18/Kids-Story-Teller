import json
import boto3
import urllib.parse
import os
from datetime import datetime

s3 = boto3.client("s3")
polly = boto3.client("polly")
dynamodb = boto3.resource("dynamodb")

BUCKET = os.environ["BUCKET_NAME"]
TABLE = dynamodb.Table(os.environ["TABLE_NAME"])

def lambda_handler(event, context):

    try:

        record = event["Records"][0]

        key = urllib.parse.unquote_plus(record["s3"]["object"]["key"])

        story_id = key.split("/")[-1].replace(".txt", "")

        # Read Story
        response = s3.get_object(
            Bucket=BUCKET,
            Key=key
        )

        story = response["Body"].read().decode("utf-8")

        title = response["Metadata"].get("title", "Untitled Story")

        # Convert to Speech
        speech = polly.synthesize_speech(
            Text=story,
            OutputFormat="mp3",
            VoiceId="Joanna"
        )

        audio_key = f"audio/{story_id}.mp3"

        s3.put_object(
            Bucket=BUCKET,
            Key=audio_key,
            Body=speech["AudioStream"].read(),
            ContentType="audio/mpeg"
        )

        # Save Metadata
        TABLE.put_item(
            Item={
                "storyId": story_id,
                "title": title,
                "storyFile": key,
                "audioFile": audio_key,
                "voice": "Joanna",
                "status": "Completed",
                "uploadedAt": datetime.utcnow().isoformat()
            }
        )

        return {
            "statusCode": 200,
            "body": json.dumps("Story processed successfully")
        }

    except Exception as e:

        print(e)

        raise e