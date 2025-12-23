import fs from "fs";
import CSVFileValidator from "csv-file-validator";
import { csvValidationConfig } from "./CsvValidationConfig";
import { expect, Page } from "@playwright/test";
import { CalculatorPage } from '../..//pages/CalculatorPage';

export type NormalizedCsvValidation = {
  inValidMessages: string[];
  data: Record<string, string>[];
};

export class CsvValidator {
   private calculatorPage: CalculatorPage;

  constructor(page: Page) {
    this.calculatorPage = new CalculatorPage(page);
  }

  async validateFile(filePath: string): Promise<NormalizedCsvValidation> {
    const csv = await fs.promises.readFile(filePath, "utf-8");
    const raw: any = await CSVFileValidator(csv, csvValidationConfig);

    // Normalizing across lib/typing variants
    const inValidMessages: string[] =
      raw?.inValidMessages ?? raw?.invalidMessages ?? raw?.errors ?? [];
    const data: Record<string, string>[] = raw?.data ?? [];
    return { inValidMessages, data };
  }

  async generalChecksForCSV(filePath: string): Promise<Record<string, string>[]> {
    //Validate CSV structure and content
    const { inValidMessages, data } = await this.validateFile(filePath);

    //Sanity check the parsed result
    const messages = Array.isArray(inValidMessages) ? inValidMessages : [];
    expect(messages, messages.join("\n")).toHaveLength(0);
    expect(data.length).toBeGreaterThan(0);

    return data;
  }

  //Compare actual and expected values in field
  async compareFieldValue(filePath: string, fieldName: string, expectedValue: string): Promise<boolean> {
    const { inValidMessages, data } = await this.validateFile(filePath);
    if (inValidMessages.length) {
      console.error("CSV structure invalid:", inValidMessages);
      return false;
    }
    if (!data.length) {
      console.error("CSV file has no data rows");
      return false;
    }
    const firstRow = data[0]!;
    const actualValue = firstRow[fieldName];
    if (actualValue === undefined) {
      console.error(`Column "${fieldName}" not found in CSV`);
      return false;
    }
    const isEqual = String(actualValue).trim() === String(expectedValue).trim();
    if (!isEqual) {
      console.error(
        `Mismatch in "${fieldName}": expected "${expectedValue}", got "${actualValue}"`
      );
    } else {
      console.log(`"${fieldName}" matches expected value: "${expectedValue}"`);
    }

    return isEqual;
  }
  //Define Total price from the csv document
  async extractTotalPrice(filePath: string): Promise<number | null> {
      const { data } = await this.validateFile(filePath);
      for (const row of data) {
        // check if the label exists in the first column
        const possibleLabel = Object.values(row).find((v) =>
        String(v).toLowerCase().includes("total price")
        );

      if (possibleLabel) {
        // find numeric value in the same row
        const numericCandidate = Object.values(row)
          .map((v) => String(v).trim())
          .find((v) => /^\d+(\.\d+)?$/.test(v));

        if (numericCandidate) {
          const totalRaw = parseFloat(numericCandidate);
        // Round to 2 decimal places
        const totalRounded = Math.round(totalRaw * 100) / 100;
        console.log(`Total Price found: ${totalRounded}`);
        return totalRounded;
        }
      }
    }
      console.warn("Total Price row not found");
      return null;
  }  
 
  //Compare prices fomr CSV and UI
  async compareCsvTotalWithUi(filePath: string): Promise<void> {
    
      const csvTotal = await this.extractTotalPrice(filePath);
      expect(csvTotal, "CSV total price should exist").not.toBeNull();

      const uiPrice = await this.calculatorPage.priceCalculator.showBasePrice();

      console.log(`CSV Total: ${csvTotal}, UI Total: ${uiPrice}`);
      expect(csvTotal).toBeCloseTo(uiPrice);
  }  
}



