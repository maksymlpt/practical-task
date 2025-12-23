import { ValidatorConfig } from "csv-file-validator";

const requiredErr = (msg: string) =>
  (_headerName: string, _rowNumber: number, _columnNumber: number) => msg;

const cellErr = (msg: string) =>
  (_val: string | number | boolean, _rowNumber: number, _columnNumber: number) =>
    msg;

export const csvValidationConfig: ValidatorConfig = {
  isHeaderNameOptional: false,
  headers: [
    {
      name: "service_display_name",
      inputName: "service_display_name",
      required: true,
      requiredError: requiredErr("Missing 'service_display_name'"),
      validate: (v) => String(v).trim().length > 0,
      validateError: cellErr("service_display_name cannot be empty"),
    },
    {
      name: "name",
      inputName: "name",
      required: true,
      requiredError: requiredErr("Missing 'name'"),
      validate: (v) => String(v).trim().length > 0,
      validateError: cellErr("name cannot be empty"),
    },
    {
      name: "quantity",
      inputName: "quantity",
      required: true,
      requiredError: requiredErr("Missing 'quantity'"),
      validate: (v) => /^\d+(\.\d+)?$/.test(String(v).trim()),
      validateError: cellErr("quantity must be a number"),
    },
    {
      name: "region",
      inputName: "region",
      required: true,
      requiredError: requiredErr("Missing 'region'"),
      validate: (v) => String(v).trim().length > 0,
      validateError: cellErr("region cannot be empty"),
    },
    {
      name: "service_id",
      inputName: "service_id",
      required: true,
      requiredError: requiredErr("Missing 'service_id'"),
      validate: (v) => String(v).trim().length > 0,
      validateError: cellErr("service_id cannot be empty"),
    },
    {
      name: "sku",
      inputName: "sku",
      required: true,
      requiredError: requiredErr("Missing 'sku'"),
      validate: (v) => String(v).trim().length > 0,
      validateError: cellErr("sku cannot be empty"),
    },
    {
      name: "total_price, USD",
      inputName: "total_price, USD",
      required: true,
      requiredError: requiredErr("Missing 'total_price, USD'"),
      validate: (v) => /^-?\d+(\.\d+)?$/.test(String(v).trim()),
      validateError: cellErr("total_price, USD must be a number"),
    },
    {
      name: "notes",
      inputName: "notes",
      required: true, // column must exist
      // value may be empty; keep validate always true
      validate: () => true,
      validateError: cellErr("notes invalid"),
    },
  ],
};
