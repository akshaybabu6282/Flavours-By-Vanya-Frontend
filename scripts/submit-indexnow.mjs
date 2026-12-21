import fs from "node:fs";

const host = "www.vanyaecoproducts.in";
const key = "d48e4717904f4d4ea5e89789c28bd46e";
const keyLocation = `https://${host}/${key}.txt`;

try {
  const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");

  const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => url.startsWith(`https://${host}/`));

  if (urlList.length === 0) {
    console.log("IndexNow: No URLs found in sitemap.");
  } else {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host,
        key,
        keyLocation,
        urlList,
      }),
    });

    if (response.ok) {
      console.log(`IndexNow: Submitted ${urlList.length} URLs successfully.`);
    } else {
      console.log(`IndexNow: Submission returned status ${response.status}.`);
    }
  }
} catch (error) {
  console.log(`IndexNow: Submission skipped. ${error.message}`);
}