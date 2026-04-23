import { parse } from "node-html-parser";
import axios from "axios";
import fs from "fs";
import shell from "shelljs";

const getCommand = (contribution) => {
  return `GIT_AUTHOR_DATE="${contribution.date}T12:00:00" GIT_COMMITTER_DATE="${contribution.date}T12:00:00" git commit --allow-empty -m "Rewriting History!" > /dev/null\n`.repeat(
    contribution.count
  );
};

export default async (input) => {
  const res = await axios.get(
    `https://github.com/users/${input.username}/contributions?from=${input.year}-01-01&to=${input.year}-12-31`
  );

  const document = parse(res.data);
  const elements = document.querySelectorAll("td.ContributionCalendar-day");

  const filteredDays = [];
  elements.forEach((el) => {
    // GH no longer stores contribution counts on the squares themselves —
    // the number lives in the matching <tool-tip for="..."> element.
    const tooltip = document.querySelector(`tool-tip[for="${el.id}"]`);
    const text = tooltip?.firstChild?.textContent ?? "";

    if (!text || text.includes("No")) return;

    const count = parseInt(text.split(" contribution")[0], 10);
    filteredDays.push({
      date: el.getAttribute("data-date"),
      count: isNaN(count) ? 0 : count,
    });
  });

  const script = filteredDays
    .map(getCommand)
    .join("\n")
    .concat("git pull origin main\n", "git push -f origin main");

  fs.writeFile("script.sh", script, () => {
    console.log("\nFile was created successfully.");

    if (input.execute) {
      console.log("This might take a moment!\n");
      shell.exec("sh ./script.sh");
    }
  });
};
