import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, "leads.json");

export interface TrialLead {
  id: string;
  type: "trial";
  email: string;
  status: "active" | "contacted" | "converted";
  createdAt: string;
}

export interface AuditLead {
  id: string;
  type: "audit";
  companyName: string;
  email: string;
  cloudProvider: string;
  endpoints: string;
  message?: string;
  status: "pending" | "scheduled" | "completed";
  createdAt: string;
}

export interface StoreData {
  trials: TrialLead[];
  audits: AuditLead[];
  stats: {
    threatsBlockedBase: number;
    activeSOCs: number;
    defenseUptime: string;
  };
}

const defaultData: StoreData = {
  trials: [],
  audits: [],
  stats: {
    threatsBlockedBase: 10485920,
    activeSOCs: 524,
    defenseUptime: "99.99%",
  },
};

class LeadStore {
  private data: StoreData;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): StoreData {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const fileContent = fs.readFileSync(DATA_FILE, "utf-8");
        return JSON.parse(fileContent);
      }
    } catch (err) {
      console.warn("Could not read leads.json, initializing default storage:", err);
    }
    return JSON.parse(JSON.stringify(defaultData));
  }

  private saveData(): void {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2), "utf-8");
    } catch (err) {
      console.error("Failed to save leads.json:", err);
    }
  }

  public addTrial(email: string): TrialLead {
    const newLead: TrialLead = {
      id: `trial_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: "trial",
      email: email.trim().toLowerCase(),
      status: "active",
      createdAt: new Date().toISOString(),
    };
    this.data.trials.unshift(newLead);
    this.saveData();
    return newLead;
  }

  public addAudit(params: {
    companyName: string;
    email: string;
    cloudProvider: string;
    endpoints: string;
    message?: string;
  }): AuditLead {
    const newAudit: AuditLead = {
      id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: "audit",
      companyName: params.companyName.trim(),
      email: params.email.trim().toLowerCase(),
      cloudProvider: params.cloudProvider.trim(),
      endpoints: params.endpoints.trim(),
      message: params.message?.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    this.data.audits.unshift(newAudit);
    this.saveData();
    return newAudit;
  }

  public getAllLeads() {
    return {
      trials: this.data.trials,
      audits: this.data.audits,
      totalCount: this.data.trials.length + this.data.audits.length,
    };
  }

  public getStats() {
    // Dynamically increment counter based on timestamp for realistic telemetry
    const elapsedSeconds = Math.floor(Date.now() / 1000) % 86400;
    const dynamicThreats = this.data.stats.threatsBlockedBase + elapsedSeconds * 12;

    return {
      threatsBlocked: dynamicThreats.toLocaleString() + "+",
      enterpriseSOCs: (this.data.stats.activeSOCs + this.data.audits.length).toString() + "+",
      uptime: this.data.stats.defenseUptime,
      latency: "< 1ms",
      registeredTrials: this.data.trials.length,
      scheduledAudits: this.data.audits.length,
      serverTime: new Date().toISOString(),
    };
  }
}

export const store = new LeadStore();
