import { google } from 'googleapis'
import { sheets_v4 } from 'googleapis'

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets']

export async function getSheetsClient(googleServiceAccount: string) {
    const credentials = JSON.parse(googleServiceAccount)
    const client = new google.auth.JWT({
        email: credentials.client_email,
        key: credentials.private_key,
        scopes: SCOPES
    })
    await client.authorize()
    return google.sheets({ version: 'v4', auth: client })
}

export async function readSheet(
    client: sheets_v4.Sheets,
    spreadsheetId: string,
    range: string
) {
    const res = await client.spreadsheets.values.get({ spreadsheetId, range })
    return res.data.values || ["No data found"]
}

export async function writeSheet(client: sheets_v4.Sheets, spreadsheetId: string, range: string, values: any[][]) {
    await client.spreadsheets.values.update({
        spreadsheetId,
        range,
        valueInputOption: 'RAW',
        requestBody: { values }
    })
}