const model = require('./models/model');
const con = require('./db/connection');

// Setup script to initialize default categories for the expense tracker
// Author: Ranil1243
async function addCategories() {
    try {
        const db = await con;
        if (!db) {
            console.log("Failed to connect to database");
            return;
        }
        
        console.log("Connected to MongoDB");
        
        // Clear existing categories to avoid duplicates
        await model.Categories.deleteMany({});
        console.log("Cleared existing categories");
        
        // Add the three category types
        const categories = [
            { type: "Investment", color: "#FCBE44" },
            { type: "Expense", color: "#FF6B6B" }, 
            { type: "Savings", color: "#4ECDC4" }
        ];
        
        for (let cat of categories) {
            const newCategory = new model.Categories(cat);
            await newCategory.save();
            console.log(`Created category: ${cat.type}`);
        }
        
        console.log("Categories setup complete!");
        process.exit(0);
        
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
}

addCategories();
