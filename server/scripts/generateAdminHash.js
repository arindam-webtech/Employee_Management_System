const bcrypt = require("bcrypt");

async function generateHash() {
  try {
    const password = "admin123";
    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);

    console.log("Password:", password);
    console.log("Bcrypt Hash:", hash);
  } catch (error) {
    console.error("Failed to generate hash:", error.message);
    process.exit(1);
  }
}

generateHash();
