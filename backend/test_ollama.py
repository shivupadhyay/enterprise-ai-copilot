from app.services.llm_services import stream_response
import asyncio

async def main():
    print("AI Response: ", end="", flush=True)

    async for chunk in stream_response(
        "Hello, can you provide a brief overview of the latest advancements in AI language models and their potential applications in various industries?"
    ):
        print(chunk, end="", flush=True)

    print()


asyncio.run(main())
