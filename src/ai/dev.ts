import { config } from 'dotenv';
config();

import '@/ai/flows/receive-marketing-advice-flow.ts';
import '@/ai/flows/handle-off-topic-queries-flow.ts';