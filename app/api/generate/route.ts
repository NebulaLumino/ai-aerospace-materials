import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || '', baseURL: process.env.OPENAI_API_KEY ? undefined : 'https://api.deepseek.com/v1' });
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { application, operatingEnvironment, loadRequirements, temperatureRange, weightConstraint, certificationLevel, budget } = body;
    const prompt = `You are an expert aerospace materials engineer. Generate a comprehensive aerospace material selection and specification report.

## Material Requirements
- Application: ${application}
- Operating Environment: ${operatingEnvironment}
- Load Requirements: ${loadRequirements}
- Temperature Range: ${temperatureRange}
- Weight Constraint: ${weightConstraint}
- Certification Level: ${certificationLevel}
- Budget: ${budget}

Generate a detailed report with:
# 🔧 AEROSPACE MATERIALS SPECIFICATION REPORT

## 1. Material Recommendations Ranked
[Top 5 material recommendations ranked by performance-to-weight ratio with rationale]

## 2. Property Comparison Table
[Mechanical properties, thermal properties, fatigue life, corrosion resistance comparison table]

## 3. Manufacturing Considerations
[Fabrication methods, joinability, formability, inspection requirements]

## 4. Certification Pathway
[Qualification testing requirements, standards (AMS, ASTM, MIL-SPEC), timeline]

## 5. Weight Savings Analysis
[Comparison to baseline materials, weight reduction percentage, structural implications]

## 6. Cost-Performance Tradeoffs
[Unit cost, lifecycle cost, risk-adjusted cost comparison]

Format as professional markdown with tables.`;
    const model = process.env.OPENAI_API_KEY ? 'gpt-4o' : 'deepseek-chat';
    const completion = await openai.chat.completions.create({ model, messages: [{ role: 'user', content: prompt }], max_tokens: 3000 });
    return NextResponse.json({ report: completion.choices[0]?.message?.content || 'Error generating report.' });
  } catch (error: unknown) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 }); }
}
