import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

import generatePage1 from "./pdfSections/page1.js";
import generatePage2 from "./pdfSections/page2.js";
import generatePage3 from "./pdfSections/page3.js";

import {

    generateCategoryChart,

    generateDailyTrendChart,

    generateComparisonChart

} from "./chartService.js";

export const generateReportPDF = async (reportData) => {

    // =====================================
    // Reports Folder
    // =====================================

    const reportsDir = path.join(process.cwd(), "Reports");

    if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
    }

    // =====================================
    // File Name
    // =====================================

    const fileName = `Monthly_Report_${Date.now()}.pdf`;

    const filePath = path.join(reportsDir, fileName);

    // =====================================
    // PDF Document
    // =====================================

    const doc = new PDFDocument({

        size: "A4",

        margin: 0,

        bufferPages: true

    });

    // =====================================
    // Output Stream
    // =====================================

    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    // =====================================
    // Generate Charts (Future)
    // =====================================

reportData.categoryChart =
    await generateCategoryChart(
        reportData.categoryBreakdown
    );

reportData.dailyTrendChart =
    await generateDailyTrendChart(
        reportData.dailyTrend
    );

reportData.comparisonChart =
    await generateComparisonChart(
        reportData.comparison
    );

    // =====================================
    // Page 1
    // =====================================

    generatePage1(doc, reportData);

    // =====================================
    // Page 2
    // =====================================

    doc.addPage();

    generatePage2(doc, reportData);

    // =====================================
    // Page 3
    // =====================================

    doc.addPage();

    generatePage3(doc, reportData);

    // =====================================
    // Finish PDF
    // =====================================

    doc.end();

    // =====================================
    // Wait Until PDF Is Written
    // =====================================

    await new Promise((resolve, reject) => {

        stream.on("finish", resolve);

        stream.on("error", reject);

    });

    // =====================================
    // Return Result
    // =====================================

    return {

        success: true,

        fileName,

        filePath,

        downloadUrl: `/reports/${fileName}`

    };

};