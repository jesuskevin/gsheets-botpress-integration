import * as sdk from '@botpress/sdk'
import * as bp from '.botpress'
import { getSheetsClient, readSheet, writeSheet } from './googleSheets'

export default new bp.Integration({
  register: async ({ctx}) => {
    /**
     * This is called when an integration configuration is saved.
     * You should use this handler to instanciate ressources in the external service and ensure that the configuration is valid.
     */
    const { googleServiceAccount, spreadsheetId } = ctx.configuration
    if ((typeof googleServiceAccount !== 'string' || !googleServiceAccount) || (!spreadsheetId || typeof spreadsheetId !== 'string')) {
      throw new sdk.RuntimeError('Invalid configuration: googleServiceAccount and spreadsheetId are required and must be a string')
    }
  },
  unregister: async () => {
    /**
     * This is called when a bot removes the integration.
     * You should use this handler to instanciate ressources in the external service and ensure that the configuration is valid.
     */
  },
  actions: {
    helloWorld: async (props) => {
      /**
       * This is called when a bot calls the action `helloWorld`.
       */
      props.logger.forBot().info('Hello World!') // this log will be visible by the bots that use this integration

      let { name } = props.input
      name = name || 'World'
      return { message: `Hello "${name}"! Nice to meet you ;)` }
    },

    readFromSheet: async (props) => {
      /**
       * This is called when a bot calls the action `readSheet`.
       */
      const { range } = props.input
      const { googleServiceAccount, spreadsheetId } = props.ctx.configuration
      const sheetsClient = await getSheetsClient(googleServiceAccount)
      const values = await readSheet(sheetsClient, spreadsheetId, range);
      return { values }
    },

    writeToSheet: async (props) => {
      /**
       * This is called when a bot calls the action `writeSheet`.
       */
      const { range, values } = props.input
      const { googleServiceAccount, spreadsheetId } = props.ctx.configuration
      const sheetsClient = await getSheetsClient(googleServiceAccount)
      await writeSheet(sheetsClient, spreadsheetId, range, values)
      return { message: 'Data written successfully' }
    }
  },
  channels: {},
  handler: async () => { },
})
