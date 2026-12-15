import * as rethink from 'rethinkdb';

// Direct messages are stored in RethinkDB. When it is unreachable the API
// still starts; messaging routes answer 503 (see MessagingAvailableGuard).
export const RethinkdbProvider = {
  provide: 'RethinkdbProvider',
  useFactory: async (): Promise<rethink.Connection | null> => {
    try {
      return await rethink.connect({
        host: process.env.RETHINKDB_HOST || 'localhost',
        port: Number(process.env.RETHINKDB_PORT || 28015),
        db: 'test', // queries name their database (somaMsg) explicitly
      });
    } catch (e) {
      console.warn(
        `RethinkDB unavailable (${e.message}); direct messaging is disabled.`,
      );
      return null;
    }
  },
};
