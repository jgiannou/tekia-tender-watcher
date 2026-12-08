export type SaasOrganization = {
  id: string;
  name: string;
  slug: string;
  role: "OWNER" | "ADMIN" | "MEMBER";
};

export type ThemePreference = "DARK" | "LIGHT" | "SYSTEM";

export type OnboardingStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "DISMISSED";

export type SaasUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  emailVerified?: boolean;
};

export type ScanAccessStatus =
  | "unverified"
  | "trial"
  | "promo"
  | "trial_expired"
  | "active"
  | "inactive";

export type ScanAccess = {
  emailVerified: boolean;
  status: ScanAccessStatus;
  planKey: string;
  plan?: string;
  trialEndsAt: string | null;
  promo?: {
    promotionKey: string;
    activatedAt: string;
    expiresAt: string;
    daysRemaining: number;
  } | null;
  limits: {
    maxActiveWatchProfiles: number;
    maxActiveFollowedTenders?: number;
    storageBytes?: number;
    periodicScansPerDay: number;
    manualProfileScansPerDay: number;
    includedSeats?: number;
    maxSeatsSelfService?: number;
    advancedWatchProfileFilters?: boolean;
    emailMode?: "DIGEST" | "IMMEDIATE";
  };
  usage: { day: string; periodic: number; manual: number };
  seats?: {
    includedSeats: number;
    extraSeats: number;
    seatLimit: number;
    selfServiceCap: number;
  };
  canManualKimdisSearch: boolean;
  canRunManualProfileScan: boolean;
  canRunPeriodicScan: boolean;
  blockCode: string | null;
};

export type CompanyProfile = {
  legalName: string;
  distinctiveTitle: string | null;
  afm: string | null;
  gemiNumber: string | null;
  status: string | null;
  gemiService: string | null;
  legalType: string | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  incorporationDate: string | null;
  address: {
    street: string | null;
    streetNumber: string | null;
    zipCode: string | null;
    city: string | null;
    municipality: string | null;
    prefecture: string | null;
  };
  source: "GEMI" | "MANUAL" | null;
  lastSyncedAt: string | null;
};

export type OrganizationActivity = {
  code: string;
  description: string;
  isPrimary: boolean;
  source?: "GEMI" | "MANUAL";
};

export type NotificationPreferences = {
  emailEnabled: boolean;
  recipients: string[];
  /** Europe/Athens HH:00 slots; capped by plan maxDigestHoursPerDay (empty on Free). */
  digestHours: string[];
  emailDeliveryMode?: "DIGEST" | "IMMEDIATE";
  weeklyEmailEnabled?: boolean;
  weeklyRecipient?: string | null;
  weeklyDigestWeekday?: number;
  weeklyDigestHour?: string;
  weeklyLastSentAt?: string | null;
  events: {
    newOpportunity: boolean;
    relatedActOnFollowed: boolean;
    postSubmissionUpdate: boolean;
    /** Pro-only. */
    deadlineRadar: boolean;
  };
};

export type OrgSettings = {
  company: CompanyProfile;
  activities: OrganizationActivity[];
  notifications: NotificationPreferences;
  onboardingStatus: OnboardingStatus;
  onboardingMeta: Record<string, unknown> | null;
};

export type CompanyRegistryRecord = {
  gemiNumber: string;
  afm: string;
  legalName: string;
  distinctiveTitle: string | null;
  status: string | null;
  gemiService: string | null;
  legalType: string | null;
  website: string | null;
  email: string | null;
  incorporationDate: string | null;
  address: CompanyProfile["address"];
  activities: Array<{
    code: string;
    description: string;
    isPrimary: boolean;
    kadVersion?: string | null;
  }>;
  source: "GEMI";
};

export type WatchSuggestion = {
  cpvs: Array<{ code: string; label: string }>;
  keywords: string[];
  categories: string[];
};

export type MatchingMode = "STRICT" | "BALANCED" | "BROAD";
export type NotificationOverride = "INHERIT" | "DISABLED" | "IMMEDIATE";
export type ScanState = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";

export type WatchProfile = {
  id: string;
  name: string;
  enabled: boolean;
  keywords: unknown;
  negativeKeywords?: unknown;
  cpvs: unknown;
  minBudget?: number | null;
  maxBudget?: number | null;
  recordTypes?: unknown;
  matchingMode?: MatchingMode | string;
  notificationOverride?: NotificationOverride | string;
  scanState?: ScanState | string;
  lastScannedAt?: string | null;
  initialScanCompletedAt?: string | null;
  lastMatchAt?: string | null;
  matchCount?: number;
  /** Matches that already have a published related PROC invitation. */
  invitationIssuedMatchCount?: number;
  source?: "MANUAL" | "SAVED_FROM_SEARCH" | "SETUP_RECOMMENDATION" | string;
  scanError?: string | null;
  scanPartial?: boolean;
  scanNewCount?: number | null;
  scanEvaluatedCount?: number | null;
  authority?: string | null;
  contractType?: string | null;
  procedureType?: string | null;
  dateFrom?: string | null;
  dateTo?: string | null;
  regions?: unknown;
  includeUnclassifiedRegion?: boolean;
  unclassifiedRegionCount?: number;
  dataSources?: Array<"kimdis" | "ted" | "diavgeia">;
  lastSourceFetchedAt?: string | null;
  createdAt: string;
  updatedAt?: string;
};

export type WatchProfileInput = {
  name: string;
  keywords?: string[];
  negativeKeywords?: string[];
  cpvs?: string[];
  minBudget?: number | null;
  maxBudget?: number | null;
  enabled?: boolean;
  recordTypes?: string[];
  matchingMode?: MatchingMode;
  notificationOverride?: NotificationOverride;
  authority?: string | null;
  contractType?: string | null;
  procedureType?: string | null;
  dateFrom?: string | null;
  dateTo?: string | null;
  regions?: string[];
  includeUnclassifiedRegion?: boolean;
  source?: "MANUAL" | "SAVED_FROM_SEARCH" | "SETUP_RECOMMENDATION";
  skipSimilarCheck?: boolean;
  dataSources?: Array<"kimdis" | "ted" | "diavgeia">;
};

export type ParticipationChecklist = {
  readable: boolean;
  unreadMessage: string | null;
  officialPdfUrl: string | null;
  fields: Array<{
    key: string;
    label: string;
    status: "found" | "not_found";
    value: string | null;
  }>;
  documents: Array<{
    key: string;
    label: string;
    status: "in_vault" | "missing" | "not_required";
  }>;
};

export type PriceMemory = {
  cpv: string | null;
  regionCode: string | null;
  samples: Array<{
    referenceNumber: string;
    title: string | null;
    winnerName: string | null;
    awardAmount: number | null;
    budgetWithoutVat: number | null;
    ratio: number | null;
    signedDate: string | null;
    publicKimdisUrl: string | null;
  }>;
  thin: boolean;
  note: string | null;
  coverage?: {
    source: string;
    complete: boolean;
    descriptionEl: string;
  };
};

export type ExpiringContractRow = {
  tenderId: string;
  referenceNumber: string;
  title: string | null;
  authority: string | null;
  cpv: string | null;
  endsAt: string;
  publicKimdisUrl: string | null;
};

export type DiavgeiaLink = {
  ada: string;
  url: string;
  subject?: string | null;
};

export type IngestStatus = {
  lastSuccessAt: string | null;
  lastError: string | null;
  lastStartedAt: string | null;
  fresh: boolean;
  stale?: boolean;
  health?: "HEALTHY" | "DEGRADED" | "STALE";
  ageSeconds?: number | null;
  labelEl: string;
};

export type OpportunityMatchMeta = {
  matchedProfiles: Array<{
    id: string;
    name: string;
    score: number;
    reasons: string[];
  }>;
  highestScore: number;
};

export type Opportunity = {
  id: string;
  score: number | null;
  scoreReasons: unknown;
  matchMeta: OpportunityMatchMeta | null;
  following: boolean;
  /** Unread NEW_OPPORTUNITY attention from a saved-search scan. */
  isNew?: boolean;
  attentionEventId?: string | null;
  /** Official PROC invitation already linked to this REQ. */
  invitationIssued?: boolean;
  relatedProcAdam?: string | null;
  relatedProcConfidence?: string | null;
  watchProfileId: string | null;
  watchProfile?: { id: string; name: string } | null;
  tender: {
    id: string;
    referenceNumber: string;
    recordType: string;
    title: string | null;
    contractingAuthority: string | null;
    budgetWithoutVat: number | null;
    submissionDate: string | null;
    finalSubmissionDate: string | null;
    cpvs: unknown;
    publicKimdisUrl: string | null;
    officialPdfUrl: string | null;
  };
};

export type LegalAcceptance = {
  termsVersion: string;
  privacyVersion: string;
  acceptedAt: string;
  source: string;
};

export type SaasMeResponse = {
  userId: string;
  user: SaasUser | null;
  theme: ThemePreference;
  gemiConfigured: boolean;
  emailEnabled?: boolean;
  activeOrganizationId: string | null;
  organizations: SaasOrganization[];
  legalAcceptance?: LegalAcceptance | null;
  currentLegalVersions?: { terms: string; privacy: string };
};

export type AttentionEvent = {
  id: string;
  type: string;
  title: string;
  createdAt: string;
  readAt: string | null;
  organizationTenderId?: string | null;
  metadata?: unknown;
  relatedTender?: {
    id: string;
    referenceNumber: string;
    title: string | null;
    recordType?: string;
    contractingAuthority?: string | null;
  } | null;
  organizationTender?: {
    id: string;
    tender?: {
      id: string;
      referenceNumber: string;
      title: string | null;
      recordType?: string;
      contractingAuthority?: string | null;
    } | null;
  } | null;
};

export type BillingInterval = "monthly" | "annual";

export type BillingCatalogPlan = {
  key: string;
  code: string;
  label: string;
  labelEl: string;
  positioning: string;
  positioningEl?: string;
  monthlyEur: number | null;
  annualEur: number | null;
  includedSeats: number;
  maxSeatsSelfService: number;
  extraSeatMonthlyEur: number | null;
  extraSeatAnnualEur: number | null;
  maxActiveWatchProfiles: number;
  maxActiveFollowedTenders: number;
  periodicScansPerDay: number;
  maxDigestHoursPerDay?: number;
  storageBytes: number;
  emailMode: "DIGEST" | "IMMEDIATE";
  emailCadence?: "WEEKLY" | "DIGEST_HOURS";
  advancedWatchProfileFilters: boolean;
  participationChecklist?: boolean;
  expiringContractList?: boolean;
  priceMemory?: boolean;
  featuresEl?: string[];
  footnoteEl?: string | null;
  ctaEl?: string;
  includesLabelEl?: string | null;
};

export type BillingCatalogResponse = {
  configured: boolean;
  notes?: {
    vatExcluded?: boolean;
    annualTwoMonthsFree?: boolean;
    contactForMoreSeatsMessage?: string;
    proSelfServiceSeatCap?: number;
  };
  plans: BillingCatalogPlan[];
  trial?: { days: number; periodicScansPerDay: number; noteEl: string };
};

export type LaunchPromoRedemption = {
  status: "ACTIVE" | "EXPIRED" | "SUPERSEDED";
  activatedAt: string;
  expiresAt: string;
  daysRemaining: number | null;
};

export type LaunchPromoState = {
  enabled: boolean;
  canActivate: boolean;
  reason: string;
  totalSlots?: number;
  redeemedSlots?: number;
  remainingSlots?: number;
  acceptingRedemptions?: boolean;
  redemption: LaunchPromoRedemption | null;
};

export type BillingStatusResponse = {
  configured: boolean;
  canManageBilling: boolean;
  planKey: string;
  status: string;
  extraSeats: number;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  hasStripeSubscription?: boolean;
  canStartProTrial?: boolean;
  launchPromo?: LaunchPromoState;
};

export type ArcProLaunchPublicMeta = {
  promotionKey: string;
  promotionActive: boolean;
  acceptingRedemptions: boolean;
  totalSlots: number;
  redeemedSlots: number;
  remainingSlots: number;
  durationDays: number;
  requiresCard: boolean;
  autoBilling: boolean;
  returnsTo: string;
  proMonthlyEur: number | null;
  redeemBy: string | null;
};

export type ArcProLaunchStatus = {
  promotionKey: string;
  enabled: boolean;
  durationDays: number;
  canActivate: boolean;
  reason: string;
  totalSlots: number;
  redeemedSlots: number;
  remainingSlots: number;
  acceptingRedemptions: boolean;
  redemption: LaunchPromoRedemption | null;
};

export type SlackNotificationPreferences = {
  newOpportunity: boolean;
  relatedActOnFollowed: boolean;
  deadlineRadar: boolean;
};

export type SlackDeliveryState =
  | "NEEDS_RECONNECT"
  | "PLAN_PAUSED"
  | "SETUP_INCOMPLETE"
  | "PAUSED"
  | "NO_CATEGORIES"
  | "ACTIVE";

export type GoogleCapabilityStatus =
  | "DISABLED"
  | "ACTIVE"
  | "PAUSED"
  | "PLAN_PAUSED"
  | "NEEDS_RECONNECT"
  | "NEEDS_RECREATE"
  | "SYNCING"
  | "DISCONNECTED";

export type GoogleIntegrationsResponse = {
  oauthConfigured: boolean;
  calendar: {
    featureAvailable: boolean;
    entitled: boolean;
    status: GoogleCapabilityStatus;
    statusLabelEl: string;
    googleEmail: string | null;
    calendarSummary: string | null;
    calendarHtmlLink: string | null;
    lastSuccessAt: string | null;
    canManage: boolean;
  };
  drive: {
    featureAvailable: boolean;
    entitled: boolean;
    status: GoogleCapabilityStatus;
    statusLabelEl: string;
    googleEmail: string | null;
    canManage: boolean;
    pickerConfigured: boolean;
    /** Plan includes Drive and the company vault. */
    importEntitled: boolean;
  };
  sheets: {
    featureAvailable: boolean;
    entitled: boolean;
    status: GoogleCapabilityStatus;
    statusLabelEl: string;
    googleEmail: string | null;
    spreadsheetUrl: string | null;
    lastSuccessAt: string | null;
    canManage: boolean;
    released: boolean;
  };
  messages: {
    freeLockedEl: string;
    calendarHintEl: string;
    calendarPauseHintEl: string;
    calendarOneWayEl: string;
    driveHintEl: string;
    importCopyHintEl: string;
    sheetsHintEl: string;
    reconnectEl: string;
    oauthCancelEl: string;
    disconnectExplainEl: string;
  };
};

export type GoogleDrivePickerToken = {
  /** Short-lived. Keep in memory only — never localStorage / sessionStorage. */
  accessToken: string;
  expiresIn: number;
  pickerApiKey: string;
  appId: string;
};

export type GoogleDriveFilePreview = {
  id: string;
  name: string;
  mimeType: string;
  mimeLabelEl: string;
  sizeBytes: number | null;
  supported: boolean;
  targetFilename: string | null;
  needsExport: boolean;
  formatLabelEl: string | null;
  errorCode: string | null;
  reasonEl: string | null;
};

export type GoogleDriveImportRecord = {
  id: string;
  googleFileId: string;
  googleFileName: string;
  googleMimeType: string;
  status: "PENDING" | "SUCCEEDED" | "FAILED";
  errorCode: string | null;
  errorEl: string | null;
  vaultDocumentId: string | null;
  importedAt: string | null;
};

export type GoogleDriveImportBatch = {
  records: GoogleDriveImportRecord[];
  active: boolean;
};

export type GoogleDriveFolderItem = {
  id: string;
  kind: "SUBFOLDER" | "SUMMARY" | "OFFICIAL_PDF" | "VAULT_DOCUMENT" | "CHECKLIST" | string;
  section: string | null;
  name: string;
  status: "PENDING" | "SUCCEEDED" | "FAILED" | "SKIPPED";
  errorCode: string | null;
  errorEl: string | null;
  retryable: boolean;
};

export type GoogleDriveFolder = {
  id: string;
  tenderId: string;
  folderName: string;
  folderUrl: string | null;
  googleEmail: string;
  status: "PENDING" | "SUCCEEDED" | "PARTIAL" | "FAILED";
  active: boolean;
  errorCode: string | null;
  errorEl: string | null;
  createdAt: string;
  completedAt: string | null;
  items: GoogleDriveFolderItem[];
  retryable: boolean;
  successEl: string | null;
  copyHintEl: string;
};

export type TenderDriveFolderPreview = {
  googleEmail: string;
  tender: {
    id: string;
    referenceNumber: string;
    title: string | null;
    contractingAuthority: string | null;
    deadlineEl: string | null;
    sourceLabelEl: string;
  };
  defaultFolderName: string;
  structure: Array<{ key: string; name: string }>;
  officialDocuments: Array<{
    key: string;
    label: string;
    mode: "pdf" | "link_only";
    modeLabelEl: string;
    url: string | null;
  }>;
  vault: {
    entitled: boolean;
    maxDocuments: number;
    documents: Array<{
      id: string;
      name: string;
      fileName: string;
      fileSizeBytes: number | null;
      supported: boolean;
      reasonEl: string | null;
    }>;
  };
  checklist: {
    entitled: boolean;
    available: boolean;
    labelEl: string;
    reasonEl: string | null;
    limitationEl: string | null;
  };
  existingFolders: GoogleDriveFolder[];
  messages: {
    destinationEl: string;
    copyHintEl: string;
    snapshotHintEl: string;
  };
};

export type SlackConnectionResponse = {
  configured: boolean;
  entitled: boolean;
  featureAvailable: boolean;
  canManage: boolean;
  messages: {
    freeLockedEl: string;
    planPausedEl: string;
    needsReconnectEl: string;
    adminsOnlyEl: string;
    connectHintEl: string;
  };
  connection: null | {
    id: string;
    status:
      | "ACTIVE"
      | "PAUSED"
      | "PLAN_PAUSED"
      | "NEEDS_RECONNECT"
      | "DISCONNECTED";
    deliveryState: SlackDeliveryState;
    deliveryStateLabelEl: string;
    teamName: string;
    channelName: string;
    channelLabel: string;
    notificationsArmed: boolean;
    preferences: SlackNotificationPreferences;
    lastTestSentAt: string | null;
    lastSuccessAt: string | null;
    lastErrorSafe: string | null;
    installedAt: string;
    updatedAt: string;
  };
};

export type SaasEntitlementsResponse = {
  entitlements: {
    maxActiveWatchProfiles: number;
    maxActiveFollowedTenders: number;
    storageBytes: number;
    periodicScansPerDay: number;
    maxDigestHoursPerDay?: number;
    manualProfileScansPerDay: number;
    includedSeats: number;
    maxSeatsSelfService: number;
    advancedWatchProfileFilters: boolean;
    emailMode: "DIGEST" | "IMMEDIATE";
    emailCadence?: "WEEKLY" | "DIGEST_HOURS";
    deadlineRadar: boolean;
    participationChecklist?: boolean;
    expiringContractList?: boolean;
    priceMemory?: boolean;
    slackNotifications?: boolean;
    companyVault?: boolean;
    outreachWorkflow?: boolean;
    submissionWorkflow?: boolean;
    priorityMonitoring?: boolean;
    tenderWorkspace?: boolean;
  };
  usage: {
    activeWatchProfiles: number;
    totalWatchProfiles: number;
    activeFollowedTenders: number;
    members: number;
  };
  scanAccess: ScanAccess;
  plan?: {
    key: string;
    code: string;
    label: string;
    labelEl: string;
    positioning: string;
    priceMonthlyEur: number | null;
    priceYearlyEur: number | null;
    extraSeatPriceMonthlyEur: number | null;
    features?: {
      advancedWatchProfileFilters?: boolean;
      prioritySupport?: boolean;
      emailMode?: "DIGEST" | "IMMEDIATE";
      emailCadence?: "WEEKLY" | "DIGEST_HOURS";
      deadlineRadar?: boolean;
      opportunityMatching?: boolean;
      matchScore?: boolean;
      matchReasons?: boolean;
      kimdisSearch?: boolean;
      procurementMonitoring?: boolean;
      relatedActMonitoring?: boolean;
      outreachWorkflow?: boolean;
      submissionWorkflow?: boolean;
      companyVault?: boolean;
      tenderWorkspace?: boolean;
      documentVersioning?: boolean;
      inAppNotifications?: boolean;
      immediateNewOpportunity?: boolean;
      immediateFollowedDevelopments?: boolean;
      priorityMonitoring?: boolean;
    };
  };
  catalog?: Array<{
    key: string;
    code: string;
    label: string;
    priceMonthlyEur: number | null;
    includedSeats: number;
    maxSeatsSelfService: number;
    maxActiveWatchProfiles: number;
    periodicScansPerDay: number;
  }>;
  contactForMoreSeatsMessage?: string;
};

export type SaasOverviewMetrics = {
  newOpportunities: number;
  monitoringActive: number;
  deadlinesSoon: number;
  submissionsActive: number;
};

export type SaasOverviewDeadline = {
  tenderId: string;
  referenceNumber: string;
  title: string | null;
  finalSubmissionDate: string;
  daysRemaining: number;
};

export type SaasOverviewMonitoringItem = {
  id: string;
  following: boolean;
  monitoringActive: boolean;
  pipelineStage: string;
  stageLabel?: string;
  nextActionLabel?: string;
  latestActivityAt?: string | null;
  waitingFor?: string | null;
  tender: {
    id: string;
    referenceNumber: string;
    title: string | null;
    recordType?: string;
    contractingAuthority?: string | null;
    finalSubmissionDate?: string | null;
  };
};

export type SaasOverviewDocumentAttention = {
  id: string;
  name: string;
  expiryDate: string | null;
  status: string;
};

export type SaasOverviewWorkflowInsights = {
  waitingForProc: number;
  newRelatedProc: number;
  submissionWithAward: number;
};

export type SaasOverviewNextAction = {
  id: string;
  tenderId: string;
  referenceNumber: string;
  recordType: string;
  title: string | null;
  actionCode: string;
  actionLabel: string;
};

export type SaasOverview = {
  greetingName: string | null;
  metrics: SaasOverviewMetrics;
  entitlements: { maxActiveWatchProfiles: number };
  watchUsage: { active: number; total: number };
  scanningProfiles: number;
  failedScanCount?: number;
  lastSystemScanAt: string | null;
  latestMatchAt: string | null;
  attention: AttentionEvent[];
  opportunities: Opportunity[];
  monitoring: SaasOverviewMonitoringItem[];
  deadlines: SaasOverviewDeadline[];
  documentsAttention: SaasOverviewDocumentAttention[];
  workflowInsights: SaasOverviewWorkflowInsights;
  nextActions: SaasOverviewNextAction[];
};

export type WorkflowNextAction = {
  code: string;
  label: string;
  description: string;
};

export type WorkflowTimelineItem = {
  kind: "official" | "organization";
  key: string;
  title: string;
  subtitle?: string | null;
  adam?: string | null;
  at: string | null;
  isNew?: boolean;
};

export type WorkflowExpectedDevelopment = {
  code: string;
  label: string;
  description: string;
} | null;

export type WorkflowOutreachDocument = {
  documentId: string;
  name: string;
  version: number | null;
};

export type WorkflowOutreach = {
  sentAt: string | null;
  method: string | null;
  recipient: string | null;
  notes: string | null;
  externalReference: string | null;
  documents: WorkflowOutreachDocument[];
};

export type TenderWorkspaceDocument = {
  id: string;
  documentId: string;
  name: string;
  status: VaultDocument["status"];
  expiryDate: string | null;
  version: number | null;
  purpose: string | null;
};

export type TenderWorkspaceSection = {
  id: string;
  label: string;
  documents: TenderWorkspaceDocument[];
};

export type TenderWorkspaceResponse = {
  workspace: { id: string; name: string; createdAt: string } | null;
  sections: TenderWorkspaceSection[];
  documentCount: number;
};

export type WorkflowThreadNode = {
  id: string;
  kind: "REQ" | "PROC" | "AWRD" | "CONTRACT" | "EXPECTED";
  labelEl: string;
  adam: string | null;
  at: string | null;
  status: "done" | "current" | "expected";
  isNew?: boolean;
};

export type InvitationTiming = {
  sampleCount: number;
  p50Days: number | null;
  p20Days: number | null;
  p80Days: number | null;
  daysSinceReq: number | null;
  progress: number | null;
  labelEl: string;
  descriptionEl: string;
};

export type BuyerCalendarMonth = {
  month: number;
  labelEl: string;
  count: number;
  intensity: number;
};

export type BuyerCalendarRow = {
  authority: string;
  totalActs: number;
  peakMonths: number[];
  months: BuyerCalendarMonth[];
  matchedInOrg: number;
};

export type BuyerCalendar = {
  yearsLookback: number;
  generatedAt: string;
  buyers: BuyerCalendarRow[];
  noteEl: string;
};

export type TenderWorkflow = {
  organizationTender: {
    id: string;
    following: boolean;
    monitoringActive: boolean;
    pipelineStage: string;
    followedAt?: string | null;
  } | null;
  tender: {
    id: string;
    referenceNumber: string;
    recordType: string;
    title: string | null;
    contractingAuthority: string | null;
    finalSubmissionDate: string | null;
  };
  relatedActs: Array<{
    id: string;
    relationType: string;
    confidence: string;
    detectionMethod?: string | null;
    targetTender: {
      id: string;
      referenceNumber: string;
      recordType: string;
      title: string | null;
    };
  }>;
  timeline: WorkflowTimelineItem[];
  threadGraph?: WorkflowThreadNode[];
  invitationTiming?: InvitationTiming | null;
  nextAction: WorkflowNextAction;
  expectedDevelopment: WorkflowExpectedDevelopment;
  outreach: WorkflowOutreach | null;
  priorityMonitoring?: {
    active: boolean;
    since: string | null;
    reason: string | null;
    lastCheckAt: string | null;
    nextCheckAt: string | null;
  } | null;
  latestSubmission: {
    id: string;
    submittedAt: string;
    submissionMethod: string;
    externalReference: string | null;
    amountWithoutVat: number | null;
    notes: string | null;
    submittedByUserId: string | null;
    result?: string | null;
  } | null;
  workspaceDocumentCount: number;
  stageLabel: string;
};

export type FormalSubmissionRow = {
  id: string;
  submittedAt: string;
  submissionMethod: string;
  recipient: string | null;
  amountWithoutVat: number | null;
  amountWithVat: number | null;
  externalReference: string | null;
  notes: string | null;
  result: string;
  submittedByUserId: string | null;
  submittedBy: { id: string; name: string; email: string } | null;
  monitoringActive: boolean;
  tender: {
    id: string;
    referenceNumber: string;
    recordType: string;
    title: string | null;
    contractingAuthority: string | null;
  };
};

export type MonitoringPipelineRow = {
  id: string;
  tenderId: string;
  following: boolean;
  monitoringActive: boolean;
  monitoringReason?: string | null;
  pipelineStage: string;
  stageLabel: string;
  operationalStatus: string;
  filterBucket: string;
  nextAction: WorkflowNextAction;
  latestDevelopment: string | null;
  hasOutreach: boolean;
  hasSubmission: boolean;
  relatedProcCount: number;
  relatedAwardCount: number;
  unreadAttentionCount: number;
  latestRelatedActAt?: string | null;
  updatedAt?: string | null;
  tender: {
    id: string;
    referenceNumber: string;
    title: string | null;
    recordType: string;
    contractingAuthority: string | null;
    finalSubmissionDate: string | null;
  };
};

export class SaasRequestError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "SaasRequestError";
    this.code = code;
  }
}

export const WATCH_PROFILE_ACTIVE_LIMIT_CODE = "watch_profile_active_limit_reached";

export const isSaasRequestError = (err: unknown): err is SaasRequestError =>
  err instanceof SaasRequestError;

const DEFAULT_MAX_ACTIVE_WATCH_PROFILES = 20;

const sortAttentionEvents = (events: AttentionEvent[]) =>
  [...events].sort((a, b) => {
    const aUnread = a.readAt ? 0 : 1;
    const bUnread = b.readAt ? 0 : 1;
    if (aUnread !== bUnread) return bUnread - aUnread;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

const daysUntil = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return Math.ceil((date.getTime() - Date.now()) / 86_400_000);
};

const maxIso = (values: Array<string | null | undefined>) => {
  let best: string | null = null;
  let bestTime = -Infinity;
  for (const value of values) {
    if (!value) continue;
    const time = new Date(value).getTime();
    if (!Number.isNaN(time) && time > bestTime) {
      bestTime = time;
      best = value;
    }
  }
  return best;
};

const composeOverviewFromEndpoints = async (
  organizationId: string,
  greetingName?: string | null,
): Promise<SaasOverview> => {
  const [
    attentionRes,
    monitoringRes,
    opportunitiesRes,
    profilesRes,
    entitlementsRes,
    documentsRes,
  ] = await Promise.all([
    saasApi
      .attention(organizationId, { limit: 12, light: true })
      .catch(() => ({ events: [] as AttentionEvent[] })),
    saasApi.monitoringState(organizationId),
    // Overview only needs a page of rows + aggregate counts — not the full inbox.
    saasApi.listOpportunities(organizationId, { limit: 30 }),
    saasApi.listWatchProfiles(organizationId),
    saasApi.getEntitlements(organizationId).catch(() => null),
    saasApi.vaultDocuments(organizationId).catch(() => ({ documents: [] as VaultDocument[] })),
  ]);

  const profiles = profilesRes.profiles;
  const activeProfiles = profiles.filter((p) => p.enabled);
  const scanningProfiles = profiles.filter(
    (p) => p.enabled && (p.scanState ?? "").toUpperCase() === "RUNNING",
  ).length;
  const failedScanCount = profiles.filter(
    (p) => p.enabled && (p.scanState ?? "").toUpperCase() === "FAILED",
  ).length;

  const entitlements = entitlementsRes?.entitlements ?? {
    maxActiveWatchProfiles: DEFAULT_MAX_ACTIVE_WATCH_PROFILES,
  };
  const watchUsage = entitlementsRes?.usage
    ? {
        active: entitlementsRes.usage.activeWatchProfiles,
        total: entitlementsRes.usage.totalWatchProfiles,
      }
    : {
        active: activeProfiles.length,
        total: profiles.length,
      };

  const organizationTenders = monitoringRes.organizationTenders;
  const monitoringActive = organizationTenders.filter((row) => row.monitoringActive).length;
  const submissionsActive = organizationTenders.filter((row) => {
    const stage = (row.pipelineStage ?? "").toUpperCase();
    return stage === "SUBMITTED" || stage.includes("SUBMISSION");
  }).length;

  const deadlines: SaasOverviewDeadline[] = organizationTenders
    .map((row) => {
      const finalDate = row.tender?.finalSubmissionDate;
      if (!finalDate) return null;
      const remaining = daysUntil(finalDate);
      if (remaining == null || remaining < 0 || remaining > 7) return null;
      if (!row.following && !row.monitoringActive) return null;
      return {
        tenderId: row.tenderId,
        referenceNumber: row.tender?.referenceNumber ?? row.tenderId,
        title: row.tender?.title ?? null,
        finalSubmissionDate: finalDate,
        daysRemaining: remaining,
      };
    })
    .filter((row): row is SaasOverviewDeadline => row != null)
    .sort((a, b) => a.daysRemaining - b.daysRemaining)
    .slice(0, 8);

  const monitoring: SaasOverviewMonitoringItem[] = organizationTenders
    .filter((row) => row.following || row.monitoringActive)
    .slice(0, 5)
    .map((row) => {
      const waitingFor =
        row.nextAction.code === "WAIT_PROC"
          ? "Επίσημη πρόσκληση"
          : row.nextAction.code === "WAIT_RESULT"
            ? "Απόφαση / αποτέλεσμα"
            : row.nextAction.code === "MONITOR"
              ? row.nextAction.label
              : null;
      return {
        id: row.id,
        following: row.following,
        monitoringActive: row.monitoringActive,
        pipelineStage: row.pipelineStage,
        stageLabel: row.stageLabel,
        nextActionLabel: row.nextAction.label,
        latestActivityAt: row.latestRelatedActAt ?? row.updatedAt ?? null,
        waitingFor,
        tender: {
          id: row.tender?.id ?? row.tenderId,
          referenceNumber: row.tender?.referenceNumber ?? "—",
          title: row.tender?.title ?? null,
          recordType: row.tender?.recordType,
          contractingAuthority: row.tender?.contractingAuthority ?? null,
          finalSubmissionDate: row.tender?.finalSubmissionDate ?? null,
        },
      };
    });

  // Prefer server aggregate when the list is truncated for speed.
  const unfollowedOpportunities =
    opportunitiesRes.unfollowed ??
    opportunitiesRes.opportunities.filter((opportunity) => !opportunity.following)
      .length;

  const documentsAttention: SaasOverviewDocumentAttention[] = documentsRes.documents
    .filter(
      (doc) => doc.status === "EXPIRING_SOON" || doc.status === "EXPIRED",
    )
    .slice(0, 6)
    .map((doc) => ({
      id: doc.id,
      name: doc.name,
      expiryDate: doc.expiryDate,
      status: doc.status,
    }));

  const waitingForProc = organizationTenders.filter(
    (row) =>
      row.filterBucket === "WAITING_PROC" ||
      (row.hasOutreach && row.relatedProcCount === 0 && !row.hasSubmission),
  ).length;
  const newRelatedProc = organizationTenders.filter(
    (row) =>
      row.relatedProcCount > 0 ||
      row.filterBucket === "NEW_DEVELOPMENT" ||
      attentionRes.events.some(
        (event) =>
          !event.readAt &&
          event.type === "RELATED_PROC_DISCOVERED" &&
          event.relatedTender?.referenceNumber === row.tender.referenceNumber,
      ),
  ).length;
  const submissionWithAward = organizationTenders.filter(
    (row) => row.hasSubmission && row.relatedAwardCount > 0,
  ).length;

  const ACTIONABLE_CODES = [
    "REVIEW_AWARD",
    "START_PREPARATION",
    "RECORD_SUBMISSION",
    "RECORD_OUTREACH",
  ];
  const nextActions: SaasOverviewNextAction[] = organizationTenders
    .filter((row) => ACTIONABLE_CODES.includes(row.nextAction.code))
    .sort(
      (a, b) =>
        ACTIONABLE_CODES.indexOf(a.nextAction.code) -
        ACTIONABLE_CODES.indexOf(b.nextAction.code),
    )
    .slice(0, 6)
    .map((row) => ({
      id: row.id,
      tenderId: row.tenderId,
      referenceNumber: row.tender?.referenceNumber ?? row.tenderId,
      recordType: row.tender?.recordType ?? "REQ",
      title: row.tender?.title ?? null,
      actionCode: row.nextAction.code,
      actionLabel: row.nextAction.label,
    }));

  return {
    greetingName: greetingName ?? null,
    metrics: {
      newOpportunities: unfollowedOpportunities,
      monitoringActive,
      deadlinesSoon: deadlines.length,
      submissionsActive,
    },
    entitlements,
    watchUsage,
    scanningProfiles,
    failedScanCount,
    lastSystemScanAt: maxIso(profiles.map((p) => p.lastScannedAt)),
    latestMatchAt: maxIso(profiles.map((p) => p.lastMatchAt)),
    attention: sortAttentionEvents(attentionRes.events).slice(0, 8),
    // Keep enough rows for Overview «Νέες ευκαιρίες» client pagination (3/page).
    opportunities: opportunitiesRes.opportunities.slice(0, 30),
    monitoring,
    deadlines,
    documentsAttention,
    workflowInsights: {
      waitingForProc,
      newRelatedProc,
      submissionWithAward,
    },
    nextActions,
  };
};

export type KimdisSearchItem = {
  adam: string;
  recordType: "REQ" | "PROC" | "AWRD" | "CONTRACT";
  title: string;
  contractingAuthority: string;
  description?: string;
  cpvs: string[];
  budgetWithoutVat: number | null;
  budgetWithVat: number | null;
  submissionDate: string | null;
  signedDate: string | null;
  finalSubmissionDate: string | null;
  procedureType: string | null;
  contractTypeLabel: string | null;
  cancelled: boolean;
  publicKimdisUrl: string;
  officialPdfUrl: string;
  openState: "OPEN" | "CLOSED" | "CANCELLED" | "UNKNOWN";
  /** Official KIMDIS NUTS code (often NUTS 3); may be null when unclassified. */
  nutsCode?: string | null;
  /** Awarded amount when known — distinct from estimated budgetWithoutVat. */
  awardAmount?: number | null;
  winnerName?: string | null;
  /** True when our DB already knows a related PROC invitation for this REQ. */
  invitationIssued?: boolean;
  relatedProcAdam?: string | null;
  relatedProcConfidence?: string | null;
};

export type KimdisRequestKind = "any" | "initial" | "approved" | "approval";

export type KimdisSearchFilters = {
  recordFamily: "REQ" | "PROC";
  page?: number;
  pageSize?: number;
  sort?: "date_desc" | "date_asc";
  title?: string;
  referenceNumber?: string;
  cpv?: string;
  organization?: string;
  contractType?: string;
  dateFrom?: string;
  dateTo?: string;
  searchAllHistory?: boolean;
  totalCostFrom?: number;
  totalCostTo?: number;
  requestKind?: KimdisRequestKind;
  procedureType?: string;
  finalSubmissionDateFrom?: string;
  finalSubmissionDateTo?: string;
  cancelDateFrom?: string;
  cancelDateTo?: string;
  signer?: string;
  regions?: string[];
  includeUnclassifiedRegion?: boolean;
};

export type KimdisSearchResult = {
  items: KimdisSearchItem[];
  page: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  mode?: "standard" | "exact_adam";
  exactAdam?: string;
  exactAdamFound?: boolean;
  regionFilter?: {
    applied: boolean;
    partial: boolean;
    scannedUpstreamPages: number;
    matchedSoFar: number;
    regions: string[];
    includeUnclassified: boolean;
  };
  publicUiEnrichment?: {
    attempted: boolean;
    ok: boolean;
    added: number;
    errorSafe?: string;
  };
};

export type VaultFolder = {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  sortOrder: number;
  isSystem: boolean;
};

export type VaultDocumentStatus =
  | "VALID"
  | "EXPIRING_SOON"
  | "EXPIRED"
  | "NO_EXPIRY";

export type VaultDocument = {
  id: string;
  folderId: string;
  name: string;
  originalFilename?: string | null;
  documentType?: string | null;
  mimeType: string | null;
  fileSize?: number | null;
  status: VaultDocumentStatus;
  version: number;
  notes: string | null;
  source: "USER_UPLOAD" | "GEMI" | "GENERATED" | "IMPORTED";
  issueDate: string | null;
  expiryDate: string | null;
  noExpiry?: boolean;
  updatedAt?: string;
  createdAt: string;
  folder?: { id: string; name: string } | null;
};

export type OutreachDraft = {
  subject: string;
  body: string;
  documentTitle: string;
  unresolvedKeys: string[];
  manualEdited: boolean;
  status: "DRAFT" | "READY" | "SENT";
  contacts: {
    name: string | null;
    department: string | null;
    email: string | null;
    phone: string | null;
  };
  suggestedContacts: {
    email: string | null;
    phone: string | null;
    source: "stored" | "extracted" | "none";
  };
  company: {
    legalName: string | null;
    brandName: string | null;
    email: string | null;
    phone: string | null;
    contactName: string | null;
  };
};

export const DOCUMENT_TYPE_OPTIONS = [
  "Πιστοποιητικό ΓΕΜΗ",
  "Πιστοποιητικό Εκπροσώπησης",
  "Φορολογική Ενημερότητα",
  "Ασφαλιστική Ενημερότητα",
  "Υπεύθυνη Δήλωση",
  "ISO",
  "Άδεια",
  "Εταιρικό Προφίλ",
  "Βεβαίωση Εμπειρίας",
  "Άλλο",
] as const;

const parseResponseJson = (text: string): unknown => {
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    // Hono unmatched routes return plain text like "404 Not Found", which
    // JSON.parse misreads as the number 404 + trailing junk.
    return null;
  }
};

const errorMessageFromPayload = (data: unknown, status: number): string => {
  if (
    typeof data === "object" &&
    data &&
    "message" in data &&
    typeof (data as { message: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }
  if (status === 401 || status === 403) return "Δεν έχετε δικαίωμα πρόσβασης.";
  if (status === 404) return "Δεν βρέθηκε.";
  if (status === 429) return "Πάρα πολλά αιτήματα. Δοκιμάστε ξανά σε λίγο.";
  if (status >= 500) return "Προσωρινό σφάλμα διακομιστή. Δοκιμάστε ξανά.";
  return `Σφάλμα αιτήματος (${status})`;
};

const errorCodeFromPayload = (data: unknown): string | undefined => {
  if (
    typeof data === "object" &&
    data &&
    "code" in data &&
    typeof (data as { code: unknown }).code === "string"
  ) {
    return (data as { code: string }).code;
  }
  if (
    typeof data === "object" &&
    data &&
    "error" in data &&
    typeof (data as { error: unknown }).error === "string"
  ) {
    return (data as { error: string }).error;
  }
  return undefined;
};

const request = async <T>(
  path: string,
  init?: RequestInit & { organizationId?: string | null },
): Promise<T> => {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (init?.organizationId) {
    headers.set("X-Organization-Id", init.organizationId);
  }

  const response = await fetch(path, {
    ...init,
    headers,
    credentials: "include",
  });

  const text = await response.text();
  const data = parseResponseJson(text);

  if (!response.ok) {
    throw new SaasRequestError(
      errorMessageFromPayload(data, response.status),
      errorCodeFromPayload(data),
    );
  }

  return data as T;
};

export const saasApi = {
  me: () => request<SaasMeResponse>("/api/saas/me"),
  updateProfile: (name: string) =>
    request<{ user: SaasUser }>("/api/saas/me/profile", {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }),
  deleteAccount: (input: { confirm: "DELETE"; password: string }) =>
    request<{
      data: {
        ok: true;
        userId: string;
        email: string;
        orgsDeleted: number;
        organizationIds: string[];
      };
    }>("/api/saas/me", {
      method: "DELETE",
      body: JSON.stringify(input),
    }),
  setTheme: (theme: ThemePreference) =>
    request<{ theme: ThemePreference }>("/api/saas/me/preferences", {
      method: "PUT",
      body: JSON.stringify({ theme }),
    }),
  acceptLegal: (input: {
    termsVersion: string;
    privacyVersion: string;
    source?: "signup" | "reaccept";
  }) =>
    request<{ legalAcceptance: LegalAcceptance }>("/api/saas/me/legal-acceptance", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  createOrganization: (name: string) =>
    request<{ organization: { id: string; name: string; slug: string } }>(
      "/api/saas/organizations",
      { method: "POST", body: JSON.stringify({ name }) },
    ),
  setActiveOrganization: (organizationId: string) =>
    request<{ organizationId: string }>("/api/saas/organizations/active", {
      method: "POST",
      body: JSON.stringify({ organizationId }),
    }),
  getTeam: (organizationId: string) =>
    request<{
      organization: { id: string; name: string; slug: string };
      role: "OWNER" | "ADMIN" | "MEMBER";
      seats: {
        includedSeats: number;
        extraSeats: number;
        seatLimit: number;
        selfServiceCap: number;
      };
      members: Array<{
        id: string;
        userId: string;
        role: "OWNER" | "ADMIN" | "MEMBER";
        createdAt: string;
        user: {
          id: string;
          name: string;
          email: string;
          image: string | null;
        };
      }>;
      invitations: Array<{
        id: string;
        email: string;
        role: "OWNER" | "ADMIN" | "MEMBER";
        status: string;
        expiresAt: string;
        createdAt: string;
      }>;
    }>("/api/saas/organizations/members", { organizationId }),
  inviteMember: (
    organizationId: string,
    body: { email: string; role?: "MEMBER" | "ADMIN" },
  ) =>
    request<{
      invitation: {
        id: string;
        email: string;
        role: string;
        status: string;
        expiresAt: string;
        createdAt: string;
      };
      emailSent: boolean;
      acceptUrl?: string;
    }>("/api/saas/organizations/invitations", {
      method: "POST",
      organizationId,
      body: JSON.stringify(body),
    }),
  cancelInvitation: (organizationId: string, invitationId: string) =>
    request<{ ok: true }>(
      `/api/saas/organizations/invitations/${encodeURIComponent(invitationId)}`,
      { method: "DELETE", organizationId },
    ),
  peekInvitation: (token: string) =>
    request<{
      invitation: {
        email: string;
        role: string;
        expiresAt: string;
        organization: { id: string; name: string; slug: string };
      };
    }>(
      `/api/saas/organizations/invitations/peek?token=${encodeURIComponent(token)}`,
    ),
  acceptInvitation: (token: string) =>
    request<{
      organization: { id: string; name: string; slug: string };
      role: string;
    }>("/api/saas/organizations/invitations/accept", {
      method: "POST",
      body: JSON.stringify({ token }),
    }),
  removeMember: (organizationId: string, memberUserId: string) =>
    request<{ ok: true }>(
      `/api/saas/organizations/members/${encodeURIComponent(memberUserId)}`,
      { method: "DELETE", organizationId },
    ),
  updateMemberRole: (
    organizationId: string,
    memberUserId: string,
    role: "MEMBER" | "ADMIN",
  ) =>
    request<{ member: { id: string; userId: string; role: string } }>(
      `/api/saas/organizations/members/${encodeURIComponent(memberUserId)}`,
      {
        method: "PATCH",
        organizationId,
        body: JSON.stringify({ role }),
      },
    ),
  attention: (
    organizationId: string,
    opts?: { limit?: number; unreadOnly?: boolean; light?: boolean },
  ) => {
    const params = new URLSearchParams();
    if (opts?.limit != null) params.set("limit", String(opts.limit));
    if (opts?.unreadOnly) params.set("unread", "1");
    if (opts?.light) params.set("light", "1");
    const qs = params.toString();
    return request<{ events: AttentionEvent[] }>(
      `/api/saas/attention${qs ? `?${qs}` : ""}`,
      { organizationId },
    );
  },
  billingCatalog: () =>
    request<BillingCatalogResponse>("/api/saas/billing/catalog"),
  billingStatus: (organizationId: string) =>
    request<BillingStatusResponse>("/api/saas/billing/status", {
      organizationId,
    }),
  billingCheckout: (
    organizationId: string,
    body: { plan: "basic" | "pro"; interval: BillingInterval; extraSeats?: number },
  ) =>
    request<{ url: string | null; mode: string; extraSeats?: number }>(
      "/api/saas/billing/checkout",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(body),
      },
    ),
  startProTrial: (organizationId: string) =>
    request<{
      ok: true;
      already: boolean;
      trialEndsAt: string | null;
      planKey: string;
    }>("/api/saas/billing/start-pro-trial", {
      method: "POST",
      organizationId,
    }),
  getArcProLaunchMeta: () =>
    request<ArcProLaunchPublicMeta>("/api/saas/promotions/arc-pro-launch"),
  getArcProLaunchStatus: (organizationId: string) =>
    request<ArcProLaunchStatus>("/api/saas/promotions/arc-pro-launch/status", {
      organizationId,
    }),
  activateArcProLaunch: (
    organizationId: string,
    attribution?: Record<string, string> | null,
  ) =>
    request<{
      ok: true;
      already: boolean;
      promotionKey: string;
      activatedAt: string;
      expiresAt: string;
      daysRemaining: number;
    }>("/api/saas/promotions/arc-pro-launch/activate", {
      method: "POST",
      organizationId,
      body: JSON.stringify(attribution ?? {}),
    }),
  billingPortal: (organizationId: string, flow?: "cancel") =>
    request<{ url: string | null; alreadyCanceling?: boolean }>(
      "/api/saas/billing/portal",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(flow ? { flow } : {}),
      },
    ),
  getEntitlements: async (organizationId: string) => {
    try {
      return await request<SaasEntitlementsResponse>("/api/saas/entitlements", {
        organizationId,
      });
    } catch (err) {
      if (
        err instanceof SaasRequestError &&
        (err.message.startsWith("HTTP 404") ||
          err.message === "Δεν βρέθηκε." ||
          err.code === "not_found")
      ) {
        const { profiles } = await saasApi.listWatchProfiles(organizationId);
        return {
          entitlements: {
            maxActiveWatchProfiles: DEFAULT_MAX_ACTIVE_WATCH_PROFILES,
            maxActiveFollowedTenders: 20,
            storageBytes: 250_000_000,
            periodicScansPerDay: 1,
            manualProfileScansPerDay: 10,
            includedSeats: 1,
            maxSeatsSelfService: 1,
            advancedWatchProfileFilters: false,
            emailMode: "DIGEST" as const,
            deadlineRadar: false,
          },
          usage: {
            activeWatchProfiles: profiles.filter((p) => p.enabled).length,
            totalWatchProfiles: profiles.length,
            activeFollowedTenders: 0,
            members: 1,
          },
          scanAccess: {
            emailVerified: true,
            status: "trial" as const,
            planKey: "trial",
            plan: "TRIAL",
            trialEndsAt: null,
            limits: {
              maxActiveWatchProfiles: DEFAULT_MAX_ACTIVE_WATCH_PROFILES,
              maxActiveFollowedTenders: 20,
              storageBytes: 250_000_000,
              periodicScansPerDay: 1,
              manualProfileScansPerDay: 10,
              includedSeats: 1,
              maxSeatsSelfService: 1,
              advancedWatchProfileFilters: false,
              emailMode: "DIGEST" as const,
            },
            usage: { day: new Date().toISOString().slice(0, 10), periodic: 0, manual: 0 },
            seats: {
              includedSeats: 1,
              extraSeats: 0,
              seatLimit: 1,
              selfServiceCap: 1,
            },
            canManualKimdisSearch: true,
            canRunManualProfileScan: true,
            canRunPeriodicScan: true,
            blockCode: null,
          },
        } satisfies SaasEntitlementsResponse;
      }
      throw err;
    }
  },
  loadOverview: (organizationId: string, greetingName?: string | null) =>
    composeOverviewFromEndpoints(organizationId, greetingName),
  monitoringState: (organizationId: string) =>
    request<{ organizationTenders: MonitoringPipelineRow[] }>(
      "/api/saas/monitoring/state",
      { organizationId },
    ),
  getSettings: (organizationId: string) =>
    request<{ settings: OrgSettings; gemiConfigured: boolean }>(
      "/api/saas/settings",
      { organizationId },
    ),
  updateCompany: (organizationId: string, company: Partial<CompanyProfile>) =>
    request<{ settings: OrgSettings }>("/api/saas/settings/company", {
      method: "PATCH",
      organizationId,
      body: JSON.stringify(company),
    }),
  updateActivities: (
    organizationId: string,
    activities: OrganizationActivity[],
  ) =>
    request<{ settings: OrgSettings; watchSuggestions: WatchSuggestion }>(
      "/api/saas/settings/activities",
      {
        method: "PUT",
        organizationId,
        body: JSON.stringify({ activities }),
      },
    ),
  updateNotifications: (
    organizationId: string,
    notifications: NotificationPreferences,
  ) =>
    request<{ settings: OrgSettings }>("/api/saas/settings/notifications", {
      method: "PUT",
      organizationId,
      body: JSON.stringify(notifications),
    }),
  getSlackConnection: (organizationId: string) =>
    request<SlackConnectionResponse>("/api/saas/integrations/slack", {
      organizationId,
    }),
  startSlackOAuth: (
    organizationId: string,
    purpose?: "CONNECT" | "REPLACE",
  ) =>
    request<{ authorizeUrl: string }>(
      "/api/saas/integrations/slack/oauth/start",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify({ purpose: purpose ?? "CONNECT" }),
      },
    ),
  updateSlackPreferences: (
    organizationId: string,
    input: {
      preferences: SlackNotificationPreferences;
      activate?: boolean;
    },
  ) =>
    request<SlackConnectionResponse>(
      "/api/saas/integrations/slack/preferences",
      {
        method: "PUT",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  pauseSlackNotifications: (organizationId: string, paused: boolean) =>
    request<SlackConnectionResponse>("/api/saas/integrations/slack/pause", {
      method: "POST",
      organizationId,
      body: JSON.stringify({ paused }),
    }),
  sendSlackTest: (organizationId: string) =>
    request<{
      ok: true;
      delivery: "queued" | "delivered";
      messageEl: string;
      channelLabel: string;
      lastTestSentAt?: string | null;
    }>("/api/saas/integrations/slack/test", {
      method: "POST",
      organizationId,
      body: "{}",
    }),
  disconnectSlack: (organizationId: string) =>
    request<SlackConnectionResponse>(
      "/api/saas/integrations/slack/disconnect",
      { method: "POST", organizationId, body: "{}" },
    ),
  getGoogleIntegrations: (organizationId: string) =>
    request<GoogleIntegrationsResponse>("/api/saas/integrations/google", {
      organizationId,
    }),
  startGoogleOAuth: (
    organizationId: string,
    input: {
      capabilities: Array<"calendar" | "drive" | "sheets">;
      purpose?: "CONNECT" | "REPLACE" | "INCREMENTAL";
    },
  ) =>
    request<{ authorizeUrl: string }>(
      "/api/saas/integrations/google/oauth/start",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  pauseGoogleCalendar: (organizationId: string, paused: boolean) =>
    request<GoogleIntegrationsResponse>(
      "/api/saas/integrations/google/calendar/pause",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify({ paused }),
      },
    ),
  syncGoogleCalendarNow: (organizationId: string) =>
    request<GoogleIntegrationsResponse>(
      "/api/saas/integrations/google/calendar/sync",
      { method: "POST", organizationId, body: "{}" },
    ),
  recreateGoogleCalendar: (organizationId: string) =>
    request<GoogleIntegrationsResponse>(
      "/api/saas/integrations/google/calendar/recreate",
      { method: "POST", organizationId, body: "{}" },
    ),
  disconnectGoogle: (
    organizationId: string,
    capability?: "calendar" | "drive" | "sheets",
  ) =>
    request<GoogleIntegrationsResponse>(
      "/api/saas/integrations/google/disconnect",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(capability ? { capability } : {}),
      },
    ),
  mintGoogleDrivePickerToken: (organizationId: string) =>
    request<GoogleDrivePickerToken>(
      "/api/saas/integrations/google/drive/picker-token",
      { method: "POST", organizationId, body: "{}" },
    ),
  previewGoogleDriveFiles: (
    organizationId: string,
    files: Array<{ id: string; name?: string; mimeType?: string; sizeBytes?: number }>,
  ) =>
    request<{ files: GoogleDriveFilePreview[]; copyHintEl: string }>(
      "/api/saas/integrations/google/drive/preview",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify({ files }),
      },
    ),
  startGoogleDriveImport: (
    organizationId: string,
    input: {
      folderId: string;
      files: Array<{ googleFileId: string; name?: string }>;
    },
  ) =>
    request<GoogleDriveImportBatch>(
      "/api/saas/integrations/google/drive/import",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  getGoogleDriveImportStatus: (organizationId: string, recordIds: string[]) =>
    request<GoogleDriveImportBatch>(
      `/api/saas/integrations/google/drive/import/status?ids=${encodeURIComponent(recordIds.join(","))}`,
      { organizationId },
    ),
  listTenderDriveFolders: (organizationId: string, tenderId: string) =>
    request<{ folders: GoogleDriveFolder[] }>(
      `/api/saas/integrations/google/drive/folders?tenderId=${encodeURIComponent(tenderId)}`,
      { organizationId },
    ),
  previewTenderDriveFolder: (
    organizationId: string,
    input: { tenderId: string; vaultDocumentIds?: string[] },
  ) =>
    request<TenderDriveFolderPreview>(
      "/api/saas/integrations/google/drive/folders/preview",
      { method: "POST", organizationId, body: JSON.stringify(input) },
    ),
  startTenderDriveFolder: (
    organizationId: string,
    input: {
      tenderId: string;
      folderName?: string;
      vaultDocumentIds: string[];
      includeOfficialDocs: boolean;
      includeChecklistSummary: boolean;
      clientRequestId: string;
    },
  ) =>
    request<{ folder: GoogleDriveFolder }>(
      "/api/saas/integrations/google/drive/folders",
      { method: "POST", organizationId, body: JSON.stringify(input) },
    ),
  getTenderDriveFolderStatus: (organizationId: string, folderId: string) =>
    request<{ folder: GoogleDriveFolder }>(
      `/api/saas/integrations/google/drive/folders/jobs/${encodeURIComponent(folderId)}`,
      { organizationId },
    ),
  retryTenderDriveFolder: (organizationId: string, folderId: string) =>
    request<{ folder: GoogleDriveFolder }>(
      `/api/saas/integrations/google/drive/folders/${encodeURIComponent(folderId)}/retry`,
      { method: "POST", organizationId, body: "{}" },
    ),
  updateOnboarding: (
    organizationId: string,
    status: OnboardingStatus,
    step?: string,
  ) =>
    request<{ settings: OrgSettings }>("/api/saas/settings/onboarding", {
      method: "PUT",
      organizationId,
      body: JSON.stringify({ status, step }),
    }),
  gemiLookup: (
    organizationId: string,
    query: { afm?: string; gemiNumber?: string },
  ) =>
    request<
      | { status: "not_configured" }
      | { status: "unavailable"; message: string }
      | { status: "not_found" }
      | { status: "found"; companies: CompanyRegistryRecord[] }
    >("/api/saas/gemi/lookup", {
      method: "POST",
      organizationId,
      body: JSON.stringify(query),
    }),
  gemiConfirm: (organizationId: string, company: CompanyRegistryRecord) =>
    request<{ settings: OrgSettings; watchSuggestions: WatchSuggestion }>(
      "/api/saas/gemi/confirm",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify({ company }),
      },
    ),
  searchKadCatalog: (organizationId: string, q: string) =>
    request<{
      activities: Array<{ code: string; description: string }>;
    }>(`/api/saas/gemi/activities?q=${encodeURIComponent(q)}`, {
      organizationId,
    }),
  watchSuggestions: (organizationId: string) =>
    request<{ suggestions: WatchSuggestion }>(
      "/api/saas/recommendations/watch",
      { organizationId },
    ),
  listWatchProfiles: (organizationId: string) =>
    request<{ profiles: WatchProfile[] }>("/api/saas/watch-profiles", {
      organizationId,
    }),
  getWatchProfile: (organizationId: string, profileId: string) =>
    request<{ profile: WatchProfile }>(`/api/saas/watch-profiles/${profileId}`, {
      organizationId,
    }),
  createWatchProfile: (organizationId: string, input: WatchProfileInput) =>
    request<{ profile: WatchProfile }>("/api/saas/watch-profiles", {
      method: "POST",
      organizationId,
      body: JSON.stringify(input),
    }),
  updateWatchProfile: (
    organizationId: string,
    profileId: string,
    input: WatchProfileInput,
  ) =>
    request<{ profile: WatchProfile }>(`/api/saas/watch-profiles/${profileId}`, {
      method: "PATCH",
      organizationId,
      body: JSON.stringify(input),
    }),
  setWatchProfileEnabled: (
    organizationId: string,
    profileId: string,
    enabled: boolean,
  ) =>
    request<{ profile: WatchProfile }>(
      `/api/saas/watch-profiles/${profileId}/enabled`,
      {
        method: "PATCH",
        organizationId,
        body: JSON.stringify({ enabled }),
      },
    ),
  deleteWatchProfile: (organizationId: string, profileId: string) =>
    request<{ deleted: boolean; id: string }>(
      `/api/saas/watch-profiles/${profileId}`,
      {
        method: "DELETE",
        organizationId,
      },
    ),
  scanWatchProfile: (
    organizationId: string,
    profileId: string,
    opts?: { force?: boolean },
  ) =>
    request<{ profile: WatchProfile }>(
      `/api/saas/watch-profiles/${profileId}/scan${opts?.force ? "?force=1" : ""}`,
      { method: "POST", organizationId },
    ),
  checkSimilarWatchProfiles: (
    organizationId: string,
    input: Partial<WatchProfileInput>,
  ) =>
    request<{ similar: WatchProfile[]; hasSimilar: boolean }>(
      "/api/saas/watch-profiles/check-similar",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  listOpportunities: (
    organizationId: string,
    opts?: {
      limit?: number;
      tenderId?: string;
      sort?: "newest" | "oldest" | "score" | "deadline";
    },
  ) => {
    const params = new URLSearchParams();
    if (opts?.limit != null) params.set("limit", String(opts.limit));
    if (opts?.tenderId) params.set("tenderId", opts.tenderId);
    if (opts?.sort) params.set("sort", opts.sort);
    const qs = params.toString();
    return request<{
      opportunities: Opportunity[];
      total?: number;
      unfollowed?: number;
      unreadNewCount?: number;
      sort?: "newest" | "oldest" | "score" | "deadline";
    }>(`/api/saas/opportunities${qs ? `?${qs}` : ""}`, {
      organizationId,
    });
  },
  markOpportunitySeen: (organizationId: string, opportunityId: string) =>
    request<{ ok: true; updated: number }>(
      `/api/saas/opportunities/${opportunityId}/seen`,
      { method: "POST", organizationId },
    ),
  kimdisMeta: (organizationId: string) =>
    request<{
      contractTypes: Record<string, string>;
      procedureTypes: Record<string, string>;
      requestKinds: Array<{ id: string; label: string }>;
    }>("/api/saas/kimdis/meta", { organizationId }),
  kimdisSearch: (organizationId: string, filters: KimdisSearchFilters) =>
    request<KimdisSearchResult>("/api/saas/kimdis/search", {
      method: "POST",
      organizationId,
      body: JSON.stringify(filters),
    }),
  getKimdisRecord: (
    organizationId: string,
    recordType: "REQ" | "PROC" | "AWRD" | "CONTRACT",
    adam: string,
  ) =>
    request<{
      item: KimdisSearchItem;
      tender: { id: string; referenceNumber: string };
    }>(
      `/api/saas/kimdis/records/${recordType}/${encodeURIComponent(adam)}`,
      { organizationId },
    ),
  markAttentionRead: (organizationId: string, eventId: string) =>
    request<{ event: AttentionEvent }>(`/api/saas/attention/${eventId}/read`, {
      method: "POST",
      organizationId,
    }),
  markAllAttentionRead: (organizationId: string) =>
    request<{ updated: number }>("/api/saas/attention/read-all", {
      method: "POST",
      organizationId,
    }),
  followTender: (organizationId: string, tenderId: string) =>
    request<{ organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/follow`,
      { method: "POST", organizationId },
    ),
  unfollowTender: (organizationId: string, tenderId: string) =>
    request<{ organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/unfollow`,
      { method: "POST", organizationId },
    ),
  dismissTender: (
    organizationId: string,
    tenderId: string,
    reason: "EXPIRED" | "NOT_INTERESTED" = "EXPIRED",
  ) =>
    request<{ organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/dismiss`,
      {
        method: "POST",
        organizationId,
        body: JSON.stringify({ reason }),
      },
    ),
  followKimdisItem: (organizationId: string, item: KimdisSearchItem) =>
    request<{ tender: { id: string; referenceNumber: string } }>(
      "/api/saas/kimdis/follow",
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(item),
      },
    ),
  getTenderWorkflow: (organizationId: string, tenderId: string) =>
    request<{ workflow: TenderWorkflow }>(
      `/api/saas/tenders/${tenderId}/workflow`,
      { organizationId },
    ),
  getParticipationChecklist: (organizationId: string, tenderId: string) =>
    request<{ checklist: ParticipationChecklist }>(
      `/api/saas/tenders/${tenderId}/participation-checklist`,
      { organizationId },
    ),
  getPriceMemory: (organizationId: string, tenderId: string) =>
    request<{ memory: PriceMemory }>(
      `/api/saas/tenders/${tenderId}/price-memory`,
      { organizationId },
    ),
  getDiavgeiaLink: (organizationId: string, tenderId: string) =>
    request<{ diavgeia: DiavgeiaLink | null }>(
      `/api/saas/tenders/${tenderId}/diavgeia`,
      { organizationId },
    ),
  getSourcesStatus: (organizationId: string) =>
    request<{
      ted: { enabled: boolean; blocker: string | null; authRequired: boolean };
      diavgeia: {
        enabled: boolean;
        blocker: string | null;
        authRequired: boolean;
        notes: string[];
      };
    }>("/api/saas/sources/status", { organizationId }),
  searchTedNotices: (
    organizationId: string,
    params?: {
      q?: string;
      cpv?: string;
      authority?: string;
      dateFrom?: string;
      dateTo?: string;
      page?: number;
      limit?: number;
    },
  ) => {
    const query = new URLSearchParams();
    if (params?.q) query.set("q", params.q);
    if (params?.cpv) query.set("cpv", params.cpv);
    if (params?.authority) query.set("authority", params.authority);
    if (params?.dateFrom) query.set("dateFrom", params.dateFrom);
    if (params?.dateTo) query.set("dateTo", params.dateTo);
    if (params?.page != null) query.set("page", String(params.page));
    if (params?.limit != null) query.set("limit", String(params.limit));
    const suffix = query.toString() ? `?${query}` : "";
    return request<{
      notices: Array<{
        publicationNumber: string;
        title: string | null;
        buyerName: string | null;
        publicationDate: string | null;
        noticeType?: string | null;
        cpvs?: string[];
        deadline?: string | null;
        estimatedValue?: number | null;
        currency?: string | null;
        nutsCode?: string | null;
        placeCity?: string | null;
        contractNature?: string | null;
        buyerCity?: string | null;
        buyerCountry?: string | null;
        noticeSubtype?: string | null;
        url: string;
        pdfUrl?: string | null;
        provenance: "ted";
      }>;
      totalNoticeCount: number | null;
      blocker: string | null;
    }>(`/api/saas/sources/ted/search${suffix}`, { organizationId });
  },
  openTedNotice: (
    organizationId: string,
    notice: {
      publicationNumber: string;
      title?: string | null;
      buyerName?: string | null;
      publicationDate?: string | null;
      noticeType?: string | null;
      cpvs?: string[];
      deadline?: string | null;
      estimatedValue?: number | null;
      currency?: string | null;
      nutsCode?: string | null;
      placeCity?: string | null;
      contractNature?: string | null;
      buyerCity?: string | null;
      buyerCountry?: string | null;
      noticeSubtype?: string | null;
      url: string;
      pdfUrl?: string | null;
    },
  ) =>
    request<{
      tender: { id: string; referenceNumber: string };
      item: KimdisSearchItem;
    }>("/api/saas/sources/ted/open", {
      method: "POST",
      organizationId,
      body: JSON.stringify({ notice }),
    }),
  followTedNotice: (
    organizationId: string,
    notice: {
      publicationNumber: string;
      title?: string | null;
      buyerName?: string | null;
      publicationDate?: string | null;
      noticeType?: string | null;
      cpvs?: string[];
      deadline?: string | null;
      estimatedValue?: number | null;
      currency?: string | null;
      nutsCode?: string | null;
      placeCity?: string | null;
      contractNature?: string | null;
      buyerCity?: string | null;
      buyerCountry?: string | null;
      noticeSubtype?: string | null;
      url: string;
      pdfUrl?: string | null;
    },
  ) =>
    request<{
      tender: { id: string; referenceNumber: string };
      organizationTender: { id: string };
    }>("/api/saas/sources/ted/follow", {
      method: "POST",
      organizationId,
      body: JSON.stringify({ notice }),
    }),
  searchDiavgeiaDecisions: (
    organizationId: string,
    params: { term: string; page?: number; size?: number },
  ) => {
    const query = new URLSearchParams({ term: params.term });
    if (params.page != null) query.set("page", String(params.page));
    if (params.size != null) query.set("size", String(params.size));
    return request<{
      decisions: Array<{
        ada: string;
        subject: string | null;
        url: string;
        provenance: "diavgeia";
      }>;
      blocker: string | null;
    }>(`/api/saas/sources/diavgeia/search?${query}`, { organizationId });
  },

  listExpiringContracts: (organizationId: string) =>
    request<{
      count: number;
      items: ExpiringContractRow[];
      listAvailable: boolean;
      /** False when org lacks KAD→CPV or saved-search CPV criteria — never treat count as personalized. */
      matchingReady: boolean;
      matchBasis: "activities" | "watch_profiles" | "both" | "none";
    }>("/api/saas/expiring-contracts", { organizationId }),
  getBuyerCalendar: (organizationId: string) =>
    request<{ calendar: BuyerCalendar }>("/api/saas/buyer-calendar", {
      organizationId,
    }),
  getIngestStatus: (organizationId: string) =>
    request<IngestStatus>("/api/saas/ingest/status", { organizationId }),
  confirmRelatedAct: (organizationId: string, linkId: string) =>
    request<{ relatedActLink: { id: string; confidence: string } }>(
      `/api/saas/related-acts/${linkId}/confirm`,
      { method: "POST", organizationId },
    ),
  dismissRelatedAct: (organizationId: string, linkId: string) =>
    request<{ relatedActLink: { id: string; confidence: string } }>(
      `/api/saas/related-acts/${linkId}/dismiss`,
      { method: "POST", organizationId },
    ),
  recordOutreach: (
    organizationId: string,
    tenderId: string,
    input: {
      sentAt?: string;
      method?: string | null;
      recipient?: string | null;
      subject?: string | null;
      body?: string | null;
      notes?: string | null;
      externalReference?: string | null;
      documentIds?: string[];
    },
  ) =>
    request<{ organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/outreach`,
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  getOutreachDraft: (organizationId: string, tenderId: string) =>
    request<{ draft: OutreachDraft }>(
      `/api/saas/tenders/${tenderId}/outreach-draft`,
      { organizationId },
    ),
  saveOutreachDraft: (
    organizationId: string,
    tenderId: string,
    input: {
      subject?: string | null;
      body?: string | null;
      manualEdited?: boolean;
      regenerate?: boolean;
      contacts?: {
        name?: string | null;
        department?: string | null;
        email?: string | null;
        phone?: string | null;
      };
    },
  ) =>
    request<{ draft: OutreachDraft }>(
      `/api/saas/tenders/${tenderId}/outreach-draft`,
      {
        method: "PUT",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  generateCompanyProfile: (organizationId: string) =>
    request<{
      document: VaultDocument;
      created: boolean;
      name: string;
    }>("/api/saas/vault/company-profile/generate", {
      method: "POST",
      organizationId,
      body: JSON.stringify({}),
    }),
  startPreparation: (organizationId: string, tenderId: string) =>
    request<{ organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/prepare`,
      { method: "POST", organizationId },
    ),
  listSubmissions: (organizationId: string) =>
    request<{ submissions: FormalSubmissionRow[] }>("/api/saas/submissions", {
      organizationId,
    }),
  recordSubmission: (
    organizationId: string,
    tenderId: string,
    input: {
      submittedAt?: string;
      submissionMethod: string;
      recipient?: string | null;
      subject?: string | null;
      amountWithoutVat?: number | null;
      amountWithVat?: number | null;
      externalReference?: string | null;
      notes?: string | null;
      documentIds?: string[];
    },
  ) =>
    request<{ submission: unknown; organizationTender: unknown }>(
      `/api/saas/tenders/${tenderId}/submissions`,
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  confirmSubmissionResult: (
    organizationId: string,
    submissionId: string,
    input: { result: "WON" | "LOST"; notes?: string | null },
  ) =>
    request<{ submission: FormalSubmissionRow; organizationTender: unknown }>(
      `/api/saas/submissions/${submissionId}/result`,
      {
        method: "PATCH",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  tenderWorkspace: (
    organizationId: string,
    tenderId: string,
    opts?: { create?: boolean },
  ) =>
    request<TenderWorkspaceResponse>(
      `/api/saas/tenders/${tenderId}/workspace${opts?.create ? "?create=1" : ""}`,
      { organizationId },
    ),
  addWorkspaceDocuments: (
    organizationId: string,
    tenderId: string,
    input: { documentIds: string[]; section?: string | null },
  ) =>
    request<TenderWorkspaceResponse>(
      `/api/saas/tenders/${tenderId}/workspace/documents`,
      {
        method: "POST",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  removeWorkspaceDocument: (
    organizationId: string,
    tenderId: string,
    refId: string,
  ) =>
    request<TenderWorkspaceResponse>(
      `/api/saas/tenders/${tenderId}/workspace/documents/${refId}`,
      { method: "DELETE", organizationId },
    ),
  vaultFolders: (organizationId: string) =>
    request<{ folders: VaultFolder[] }>("/api/saas/vault/folders", {
      organizationId,
    }),
  createVaultFolder: (
    organizationId: string,
    input: { name: string; parentId?: string | null },
  ) =>
    request<{ folder: VaultFolder }>("/api/saas/vault/folders", {
      method: "POST",
      organizationId,
      body: JSON.stringify(input),
    }),
  vaultDocuments: (
    organizationId: string,
    opts?: { folderId?: string; q?: string },
  ) => {
    const params = new URLSearchParams();
    if (opts?.folderId) params.set("folderId", opts.folderId);
    if (opts?.q) params.set("q", opts.q);
    const qs = params.toString();
    return request<{ documents: VaultDocument[] }>(
      `/api/saas/vault/documents${qs ? `?${qs}` : ""}`,
      { organizationId },
    );
  },
  uploadVaultDocument: async (
    organizationId: string,
    input: {
      file: File;
      folderId: string;
      name: string;
      documentType?: string;
      notes?: string;
      issueDate?: string;
      expiryDate?: string;
      noExpiry?: boolean;
    },
  ) => {
    const form = new FormData();
    form.set("file", input.file);
    form.set("folderId", input.folderId);
    form.set("name", input.name);
    if (input.documentType) form.set("documentType", input.documentType);
    if (input.notes) form.set("notes", input.notes);
    if (input.issueDate) form.set("issueDate", input.issueDate);
    if (input.expiryDate) form.set("expiryDate", input.expiryDate);
    form.set("noExpiry", input.noExpiry === false ? "false" : "true");

    const response = await fetch("/api/saas/vault/documents/upload", {
      method: "POST",
      headers: { "X-Organization-Id": organizationId },
      credentials: "include",
      body: form,
    });
    const data = (await response.json()) as {
      document?: VaultDocument;
      message?: string;
    };
    if (!response.ok) {
      throw new Error(
        data.message ||
          (response.status >= 500
            ? "Προσωρινό σφάλμα διακομιστή. Δοκιμάστε ξανά."
            : "Αποτυχία μεταφόρτωσης."),
      );
    }
    return data as { document: VaultDocument };
  },
  uploadVaultDocumentVersion: async (
    organizationId: string,
    documentId: string,
    file: File,
  ) => {
    const form = new FormData();
    form.set("file", file);
    const response = await fetch(
      `/api/saas/vault/documents/${documentId}/versions`,
      {
        method: "POST",
        headers: { "X-Organization-Id": organizationId },
        credentials: "include",
        body: form,
      },
    );
    const data = (await response.json()) as {
      document?: VaultDocument;
      message?: string;
    };
    if (!response.ok) {
      throw new Error(
        data.message ||
          (response.status >= 500
            ? "Προσωρινό σφάλμα διακομιστή. Δοκιμάστε ξανά."
            : "Αποτυχία νέας έκδοσης."),
      );
    }
    return data as { document: VaultDocument };
  },
  updateVaultDocument: (
    organizationId: string,
    documentId: string,
    input: {
      name?: string;
      folderId?: string;
      documentType?: string | null;
      notes?: string | null;
      issueDate?: string | null;
      expiryDate?: string | null;
      noExpiry?: boolean;
    },
  ) =>
    request<{ document: VaultDocument }>(
      `/api/saas/vault/documents/${documentId}`,
      {
        method: "PATCH",
        organizationId,
        body: JSON.stringify(input),
      },
    ),
  deleteVaultDocument: (organizationId: string, documentId: string) =>
    request<{ deleted: boolean }>(`/api/saas/vault/documents/${documentId}`, {
      method: "DELETE",
      organizationId,
    }),
  downloadVaultDocumentUrl: (documentId: string, opts?: { inline?: boolean }) =>
    `/api/saas/vault/documents/${documentId}/download${opts?.inline ? "?inline=1" : ""}`,
};
