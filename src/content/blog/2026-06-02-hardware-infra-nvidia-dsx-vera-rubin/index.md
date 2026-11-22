---
title: 'NVIDIA เปิด DSX และเร่ง Vera Rubin วันที่ 31 พฤษภาคม 2026: AI factory เริ่มวัดกันที่ tokens ต่อเมกะวัตต์'
seoTitle: 'NVIDIA DSX Vera Rubin AI Factory May 2026 - Warongkon Blog'
description: 'สรุป NVIDIA ประกาศ DSX platform และ Vera Rubin production ramp ที่ GTC Taipei วันที่ 31 พฤษภาคม 2026 สำหรับ AI factories ยุค agentic AI'
pubDate: '2026-06-02'
tags: ["Hardware", "Infrastructure", "NVIDIA", "DSX", "Vera Rubin", "AI Factory", "Data Center"]
coverImage: './cover.svg'
---

ข่าว **Hardware / Infrastructure** สำหรับรอบวันที่ **2 มิถุนายน 2026** คือชุดประกาศของ **NVIDIA** ที่ **GTC Taipei** เมื่อวันที่ **31 พฤษภาคม 2026** เกี่ยวกับ **NVIDIA DSX platform** และการ ramp เข้าสู่ full production ของ **NVIDIA Vera Rubin**

เมื่อวานบล็อกนี้พูดถึง Infineon กับ 800 VDC ใน ecosystem ของ NVIDIA MGX ข่าววันนี้ขยับขึ้นมาอีกชั้น: NVIDIA ไม่ได้พูดแค่ rack หรือ power conversion แต่กำลังนิยาม AI factory เป็นระบบครบ stack ตั้งแต่ silicon, networking, cooling, software operations, simulation ไปจนถึง partner ecosystem

## DSX คือ playbook ของ AI factory

NVIDIA อธิบาย **DSX** ว่าเป็น platform สำหรับออกแบบ, deploy และ operate AI factories โดยรวม reference designs, software libraries, APIs, accelerated computing platforms และ partner technologies เข้าด้วยกัน

สาระที่ตรวจสอบได้จากประกาศวันที่ 31 พฤษภาคม 2026:

- DSX ออกแบบมาเพื่อให้ AI factories ลด token cost และเร่ง time to first production
- **DSX MaxLPS** เน้น maximize token performance per megawatt ภายใต้ power budget คงที่
- NVIDIA ระบุว่า DSX MaxLPS รวม liquid cooling ที่ 45 องศาเซลเซียสกับ in-rack technologies เพื่อให้ operator รัน GPU ได้มากขึ้นในจุดที่ประหยัดพลังงานกว่า
- **DSX OS** เป็น open source modular software สำหรับ lifecycle management, scheduling, runtime consistency, health automation, resiliency, multi-tenant operations และ platform services
- DSX ยังมี Reference Design, DSX Sim, DSX Flex และ DSX Exchange สำหรับออกแบบ, จำลอง, เชื่อมกับสัญญาณ grid และเชื่อมข้อมูลระหว่าง IT กับ operational technology

จุดที่น่าสนใจคือ NVIDIA ใช้คำว่า token performance per megawatt อย่างชัดเจน นั่นแปลว่า metric ของ AI infrastructure กำลังเปลี่ยนจากจำนวน GPU หรือ FLOPS ไปสู่ผลผลิตจริงต่อข้อจำกัดด้านไฟฟ้า

## Vera Rubin เข้าสู่ full production

อีกประกาศหนึ่งในวันเดียวกันคือ **NVIDIA Vera Rubin** ramp เข้าสู่ full production เพื่อรองรับ agentic AI factories

ข้อมูลจาก NVIDIA ระบุว่า Vera Rubin เป็น POD-scale platform ที่รวมระบบหลายชั้นเข้าด้วยกัน เช่น Vera Rubin NVL72 systems, Vera CPU, BlueField-4 STX storage และ Spectrum-6 SPX Ethernet racks โดยบริษัทบอกว่าให้ **agent throughput ที่ scale สูงกว่า Grace Blackwell รุ่นก่อนหน้า 10 เท่า**

NVIDIA ยังระบุว่า ecosystem สำหรับ Vera Rubin มี supply chain partners จำนวนมาก รวมถึง **150 รายในไต้หวัน**, ครอบคลุม **350+ factories** ใน **30 ประเทศ** และมี system builders เช่น Dell Technologies, HPE, Lenovo, Supermicro, ASUS, Foxconn, GIGABYTE, Pegatron, QCT, Wistron และ Wiwynn

อีกประเด็นสำคัญคือ **Spectrum-X Ethernet Photonics** ซึ่ง NVIDIA ระบุว่าอยู่ใน production แล้ว และใช้ co-packaged optics กับ switching เพื่อรองรับ million-GPU AI factories

## ทำไมข่าวนี้สำคัญกว่าการเปิดตัวชิป

ถ้าอ่านแค่ชื่อ Vera Rubin อาจดูเหมือนข่าวชิปใหม่ แต่ใจกลางของข่าวคือการพยายามทำให้ AI factory กลายเป็น repeatable infrastructure product

AI workloads ยุค agentic AI ไม่ได้เป็นแค่ batch training ขนาดใหญ่ แต่มี reasoning chain, retrieval, tool use, memory, multi-step response และ workload ที่ต้องแบ่งทรัพยากรแบบ multi-tenant มากขึ้น เมื่อ workload ซับซ้อนขึ้น data center ต้องมีทั้ง performance, resiliency, security และ operations layer ที่สอดคล้องกัน

DSX จึงเป็นคำตอบเชิง platform: จำลองก่อนสร้าง, validate design ก่อนติดตั้ง rack, operate cluster ด้วย lifecycle management และใช้ metric แบบ token ต่อเมกะวัตต์เพื่อคุม economics

## สิ่งที่ยังต้องรอดู

ประกาศของ NVIDIA ยังมี forward-looking language หลายส่วน และไม่ได้เปิดเผยต้นทุนรวมของการ deploy AI factory ตาม reference design จริงในแต่ละ region

สิ่งที่ควรติดตามต่อคือ:

- DSX OS จะถูกใช้งานจริงกว้างแค่ไหนนอก ecosystem ของ NVIDIA
- cloud partners จะรายงาน utilization และ token cost ดีขึ้นตามที่คาดหรือไม่
- Vera Rubin production shipment ที่ระบุว่าเริ่มในช่วง fall จะ ramp ได้เร็วแค่ไหน
- co-packaged optics จะผ่านโจทย์ reliability และ serviceability ใน scale จริงหรือไม่
- data center operators จะปรับ power, cooling และ grid interface ตาม DSX ได้ทันหรือไม่

## มุมมองของผม

ผมมองว่าข่าว DSX กับ Vera Rubin เป็นสัญญาณว่า AI infrastructure กำลังเข้าสู่ยุค industrialization จริงจัง NVIDIA พยายามย้ายบทสนทนาจาก "ซื้อ accelerator รุ่นล่าสุด" ไปเป็น "สร้างโรงงานผลิต token ที่วัดผลและ operate ได้"

สำหรับทีมที่วางแผน AI capacity ระยะยาว คำถามสำคัญจึงไม่ใช่แค่จะซื้อ GPU อะไร แต่ต้องถามว่า infrastructure stack จะรองรับ workload แบบ agentic, power budget, cooling, security และ operations ที่ซับซ้อนขึ้นได้แค่ไหน

สรุปสั้น ๆ:
**วันที่ 31 พฤษภาคม 2026 NVIDIA ประกาศ DSX platform และ Vera Rubin production ramp ที่ GTC Taipei ข่าวนี้สะท้อนว่า AI data center กำลังถูกนิยามใหม่เป็น AI factory ที่วัดกันด้วย token performance ต่อเมกะวัตต์และความสามารถในการ operate ทั้ง stack**

## หมายเหตุเรื่องภาพประกอบ

หน้า NVIDIA Newsroom มีส่วน More Images และ download attachments แต่ shell environment ไม่สามารถ resolve DNS ของ `nvidianews.nvidia.com` เพื่อดาวน์โหลด asset เข้าสู่ repo ได้ จึงใช้ภาพ SVG ขนาด 1200x630 ที่สร้างเฉพาะบทความนี้เป็น fallback

## แหล่งอ้างอิง

- [NVIDIA Newsroom: NVIDIA DSX Gives Infrastructure Builders the Playbook for AI Factories](https://nvidianews.nvidia.com/news/dsx-infrastructure-ai-factory)
- [NVIDIA Newsroom: NVIDIA Vera Rubin Ramps Into Full Production to Power Agentic AI Factories Worldwide](https://nvidianews.nvidia.com/news/vera-rubin-full-production-agentic-ai-factory)
- [NVIDIA GTC Taipei](https://www.nvidia.com/gtc/taipei/)
