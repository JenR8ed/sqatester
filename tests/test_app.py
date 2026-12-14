import asyncio
import subprocess
import sys
from playwright.async_api import async_playwright

async def main():
    server_process = subprocess.Popen(
        ["npm", "run", "dev", "--", "--host", "127.0.0.1"],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch()
            try:
                page = await browser.new_page()
                response = await page.goto(
                    "http://127.0.0.1:5173/sqatester/",
                    wait_until="networkidle",
                    timeout=30000,
                )
                if response is None or response.status != 200:
                    raise AssertionError("Portfolio did not return HTTP 200")

                await page.get_by_role(
                    "heading", name="Jennifer McKinley", level=1
                ).wait_for()
                await page.get_by_role(
                    "heading", name="Selected public projects"
                ).wait_for()
                await page.get_by_role(
                    "heading", name="AI-List-Assist"
                ).wait_for()

                if await page.locator('a[href^="mailto:"]').count():
                    raise AssertionError("Unexpected email link found")

                print("Portfolio smoke test passed")
            finally:
                await browser.close()
    except Exception as error:
        print(f"Portfolio smoke test failed: {error}", file=sys.stderr)
        return False
    finally:
        if server_process.poll() is None:
            server_process.terminate()
            server_process.wait()

    return True

if __name__ == "__main__":
    if asyncio.run(main()):
        sys.exit(0)
    else:
        sys.exit(1)
