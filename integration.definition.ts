import { z, IntegrationDefinition } from '@botpress/sdk'
import { integrationName } from './package.json'
import { write } from 'fs'

export default new IntegrationDefinition({
  name: integrationName,
  version: '0.0.1',
  readme: 'hub.md',
  icon: 'icon.svg',
  configuration: {
    schema: z.object({
      googleServiceAccount: z.string().describe('Paste the contents of your Google service account JSON key here.'),
      spreadsheetId: z.string().describe('The ID of the Google Sheet to use.'),
    })
  },
  actions: {
    helloWorld: {
      title: 'Hello World',
      description: 'A simple hello world action',
      input: {
        schema: z.object({
          name: z.string().optional(),
        }),
      },
      output: {
        schema: z.object({
          message: z.string(),
        }),
      },
    },
    readFromSheet: {
      title: 'Read from Google Sheet',
      description: 'Reads data from a specified range in a Google Sheet',
      input: {
        schema: z.object({
          range: z.string().describe('The range to read from, e.g., "Sheet1!A1:B2"'),
        }),
      },
      output: {
        schema: z.object({
          values: z.array(z.array(z.string())).describe('The values read from the sheet'),
        }),
      }
    },
    writeToSheet: {
      title: 'Write to Google Sheet',
      description: 'Writes data to a specified range in a Google Sheet',
      input: {
        schema: z.object({
          range: z.string().describe('The range to write to, e.g., "Sheet1!A1:B2"'),
          values: z.array(z.array(z.string())).describe('The values to write to the sheet'),
        }),
      },
      output: {
        schema: z.object({
          message: z.string().describe('Confirmation message after writing to the sheet'),
        }),
      },
    },
  },
})
