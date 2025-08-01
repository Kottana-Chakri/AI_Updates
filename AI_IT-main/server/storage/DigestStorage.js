// DigestStorage: In-memory storage for digests. For production, use a real database.
export class DigestStorage {
  constructor() {
    this.digests = [];
    this.maxHistory = 30; // Keep 30 days of history
  }

  async save(digest) {
    try {
      // Remove oldest digests if we exceed max history
      if (this.digests.length >= this.maxHistory) {
        this.digests = this.digests.slice(-(this.maxHistory - 1));
      }

      // Add new digest
      const newDigest = {
        ...digest,
        id: digest.id || `digest-${Date.now()}`,
        savedAt: new Date().toISOString(),
        timestamp: digest.timestamp || new Date().toISOString()
      };
      this.digests.push(newDigest);
      return newDigest;
    } catch (error) {
      console.error('Error saving digest:', error);
      throw new Error(`Failed to save digest: ${error.message}`);
    }
  }

  async getLatest() {
    try {
      if (this.digests.length === 0) {
        return null;
      }
      // Return the most recent digest
      return this.digests[this.digests.length - 1];
    } catch (error) {
      console.error('Error fetching latest digest:', error);
      throw new Error(`Failed to fetch latest digest: ${error.message}`);
    }
  }

  async getHistory(days = 7) {
    try {
      const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
      return this.digests
        .filter(digest => new Date(digest.timestamp) > cutoffDate)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } catch (error) {
      console.error('Error fetching digest history:', error);
      throw new Error(`Failed to fetch digest history: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      return this.digests.find(digest => digest.id === id) || null;
    } catch (error) {
      console.error('Error fetching digest by ID:', error);
      throw new Error(`Failed to fetch digest: ${error.message}`);
    }
  }
}