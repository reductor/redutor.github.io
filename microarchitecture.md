---
layout: scrollytelling
title: "CPU Microarchitecture Deep Dive: From Code to Silicon"
permalink: /microarchitecture/
description: "A technical deep dive into CPU microarchitecture through the lens of linked list traversal - exploring out-of-order execution, cache behavior, and performance optimization"
---

<div class="story-section" data-section="0">
  <div class="content-panel">
    <h2>CPU Microarchitecture Deep Dive</h2>
    <p>Ever wondered what really happens when your code executes? Modern CPUs are incredibly complex machines that transform your high-level code through multiple layers of abstraction to achieve maximum performance.</p>
    <p>We'll follow a simple linked list traversal through every stage of the pipeline - from C code to assembly to micro-operations, watching as the CPU predicts, speculates, and optimizes in real-time.</p>
    <p><strong>Target Audience:</strong> Systems programmers, performance engineers, and anyone who wants to understand why their code runs fast or slow.</p>
    <p><em>Scroll down to begin our journey from code to silicon...</em></p>
  </div>
</div>

<div class="story-section" data-section="1">
  <div class="content-panel">
    <h2>The Platform: LGA1700 and DDR5</h2>
    <p>Modern high-performance systems start with the platform. Our journey begins on an Intel LGA1700 motherboard with DDR5 memory - the foundation that enables the CPU to achieve its full potential.</p>
    <h3>Platform Components:</h3>
    <ul>
      <li><strong>CPU Socket (LGA1700)</strong> - 1700 pins, 251.5mm²</li>
      <li><strong>DDR5 Memory</strong> - 64GB/s per channel, 2 channels</li>
      <li><strong>PCH (Platform Controller Hub)</strong> - I/O management</li>
      <li><strong>Power Delivery</strong> - 16-phase VRM, 250W+ capability</li>
    </ul>
    <p>The CPU package contains 24 billion transistors on a 10nm process. Every one of these transistors will work together to execute our linked list traversal. Let's zoom into the die...</p>
  </div>
</div>

<div class="story-section" data-section="2">
  <div class="content-panel">
    <h2>The CPU Die: Intel Golden Cove</h2>
    <p>Inside the CPU package lies the Golden Cove architecture - Intel's high-performance core design. This 16-core, 24-thread processor contains dedicated silicon for prediction, execution, and memory management.</p>
    <h3>Die Layout (Intel 12th Gen):</h3>
    <ul>
      <li><strong>Performance Cores (P-cores)</strong> - 8 cores, full out-of-order</li>
      <li><strong>Efficiency Cores (E-cores)</strong> - 8 cores, simpler design</li>
      <li><strong>L3 Cache</strong> - 30MB shared, non-inclusive</li>
      <li><strong>Ring Interconnect</strong> - 2048-bit, bidirectional</li>
      <li><strong>Memory Controllers</strong> - Dual-channel DDR5</li>
    </ul>
    <p>Our linked list will execute on a P-core, leveraging its sophisticated out-of-order engine. Each P-core can track 224 instructions in flight simultaneously...</p>
  </div>
</div>

<div class="story-section" data-section="3">
  <div class="content-panel">
    <h2>Golden Cove P-Core Architecture</h2>
    <p>A single P-core contains more transistors than entire processors from the 1990s. Every component is designed for one goal: extracting maximum instruction-level parallelism (ILP) from sequential code.</p>
    <h3>Core Specifications:</h3>
    <ul>
      <li><strong>Frontend Width</strong> - 6 decode, 8 μop/cycle delivery</li>
      <li><strong>Backend Width</strong> - 12 execution ports, 8 dispatch/cycle</li>
      <li><strong>Out-of-Order Window</strong> - 224-entry ROB, 168 physical registers</li>
      <li><strong>Branch Prediction</strong> - 2-level adaptive + BTB + RAS</li>
      <li><strong>Cache</strong> - 32KB L1I/L1D, 1.25MB L2</li>
    </ul>
    <p>Now let's watch our linked list code flow through this complex machine...</p>
  </div>
</div>

<div class="story-section" data-section="4">
  <div class="content-panel">
    <h2>Code Execution Flow: From C to Microops</h2>
    <p>Let's trace our linked list search through every transformation: from C source code to x86-64 assembly to micro-operations, and finally to the execution units.</p>
    <h3>Our Example Function:</h3>
    <pre><code>struct Node* find_value(struct Node* head, int target) {
    struct Node* current = head;
    while (current != NULL) {
        if (current->data == target) return current;
        current = current->next;
    }
    return NULL;
}</code></pre>
    <h3>What Makes This Interesting:</h3>
    <ul>
      <li><strong>Pointer Chasing</strong> - Each iteration depends on the previous</li>
      <li><strong>Unpredictable Memory Access</strong> - Defeats prefetchers</li>
      <li><strong>Branch Prediction Challenges</strong> - When will we find the target?</li>
      <li><strong>Cache Locality Issues</strong> - Nodes scattered in memory</li>
    </ul>
    <p>This simple loop will expose every performance challenge in modern CPUs...</p>
  </div>
</div>

<div class="story-section" data-section="5">
  <div class="content-panel">
    <h2>Frontend Pipeline Overview</h2>
    <p>The CPU frontend is where your x86-64 instructions get transformed into micro-operations (μops) that the execution engine can process. This is a 4-stage pipeline with incredible complexity.</p>
    <h3>Frontend Pipeline Stages:</h3>
    <ul>
      <li><strong>Fetch</strong> - Retrieve 16-32 bytes from I-Cache</li>
      <li><strong>Predecode</strong> - Find instruction boundaries in x86 variable-length encoding</li>
      <li><strong>Decode</strong> - Transform x86 instructions into μops (6-wide)</li>
      <li><strong>μop Generation</strong> - Complex instructions become multiple μops</li>
    </ul>
    <p>Let's watch our linked list code flow through each stage in detail. Each stage has its own specialized hardware and unique challenges.</p>
    <p><em>Scroll to see the fetch stage in action...</em></p>
  </div>
</div>

<div class="story-section" data-section="6">
  <div class="content-panel">
    <h2>Stage 1: Instruction Fetch</h2>
    <p>The fetch unit retrieves 16-32 bytes of raw instruction data from the L1 Instruction Cache. This seems simple, but x86's variable-length encoding makes it complex.</p>
    <h3>Fetch Unit Specifications:</h3>
    <ul>
      <li><strong>Fetch Width</strong> - 16-32 bytes per cycle</li>
      <li><strong>I-Cache</strong> - 32KB, 8-way associative, 64-byte lines</li>
      <li><strong>Fetch Buffer</strong> - Holds 16 bytes between fetch and predecode</li>
      <li><strong>Branch Target Buffer (BTB)</strong> - Predicts where to fetch next</li>
    </ul>
    <h3>What We're Fetching:</h3>
    <pre><code>0x488B4008  ; mov rax, QWORD PTR [rax+8]  ; 4 bytes
0x85C0      ; test eax, eax              ; 2 bytes  
0x7405      ; je +5                      ; 2 bytes
0x39F0      ; cmp eax, esi               ; 2 bytes</code></pre>
    <p>Raw bytes: <code>48 8B 40 08 85 C0 74 05 39 F0</code> - 10 bytes of our loop body.</p>
    <p>The fetch unit doesn't know where instructions begin or end yet - that's the predecoder's job!</p>
  </div>
</div>

<div class="story-section" data-section="7">
  <div class="content-panel">
    <h2>Stage 2: Predecode - Finding Instruction Boundaries</h2>
    <p>x86 instructions are variable length (1-15 bytes), so the predecoder must figure out where each instruction begins and ends. This is computationally intensive!</p>
    <h3>Predecode Challenges:</h3>
    <ul>
      <li><strong>Variable Length</strong> - Instructions from 1-15 bytes</li>
      <li><strong>Prefix Dependencies</strong> - REX, LOCK, REP prefixes change meaning</li>
      <li><strong>Disambiguation</strong> - Same bytes can mean different instructions</li>
      <li><strong>Performance Critical</strong> - Must keep up with 6-wide decode</li>
    </ul>
    <h3>Predecode Analysis of Our Bytes:</h3>
    <ul>
      <li><code>48 8B 40 08</code> → 4-byte instruction (REX.W + ModR/M + displacement)</li>
      <li><code>85 C0</code> → 2-byte instruction (no prefixes, simple encoding)</li>
      <li><code>74 05</code> → 2-byte instruction (conditional jump + offset)</li>
      <li><code>39 F0</code> → 2-byte instruction (register-to-register compare)</li>
    </ul>
    <p>The predecoder adds length markers so the decoder knows exactly where each instruction starts and ends.</p>
    <p>Fun fact: Modern x86 predecode is harder than decoding some entire RISC instruction sets!</p>
  </div>
</div>

<div class="story-section" data-section="8">
  <div class="content-panel">
    <h2>Stage 3: Instruction Decode</h2>
    <p>Now we decode the actual x86 instructions into micro-operations. Golden Cove can decode 6 instructions per cycle through 4 complex decoders + 2 simple decoders.</p>
    <h3>Decoder Architecture:</h3>
    <ul>
      <li><strong>4 Complex Decoders</strong> - Handle any x86 instruction</li>
      <li><strong>2 Simple Decoders</strong> - Fast path for common instructions</li>
      <li><strong>Microcode ROM</strong> - For complex instructions (>4 μops)</li>
      <li><strong>μop Cache</strong> - Stores decoded μops to skip decode</li>
    </ul>
    <h3>Our Instructions → μops:</h3>
    <ul>
      <li><code>mov rax, [rax+8]</code> → <strong>1 μop</strong> (LOAD port 2/3)</li>
      <li><code>test eax, eax</code> → <strong>1 μop</strong> (ALU any port)</li>
      <li><code>je +5</code> → <strong>1 μop</strong> (BRANCH port 6)</li>
      <li><code>cmp eax, esi</code> → <strong>1 μop</strong> (ALU any port)</li>
    </ul>
    <p>These are simple instructions - each maps to exactly one μop. Complex instructions like <code>rep movsb</code> can generate 100+ μops!</p>
    <p>The decoder also determines which execution port each μop can use.</p>
  </div>
</div>

<div class="story-section" data-section="9">
  <div class="content-panel">
    <h2>Stage 4: μop Generation and Port Assignment</h2>
    <p>The final frontend stage assigns each μop to specific execution ports and prepares them for the out-of-order engine. This is where the CPU's knowledge of its own capabilities matters.</p>
    <h3>Port Assignment for Our μops:</h3>
    <ul>
      <li><strong>LOAD [rax+8]</strong> → Port 2/3 (AGU + Load)</li>
      <li><strong>TEST eax, eax</strong> → Port 0/1/5/6 (ALU)</li>
      <li><strong>BRANCH je</strong> → Port 6 (Branch unit)</li>
      <li><strong>CMP eax, esi</strong> → Port 0/1/5/6 (ALU)</li>
    </ul>
    <h3>μop Queue Organization:</h3>
    <ul>
      <li><strong>μop Queue</strong> - 70 entry buffer between frontend and backend</li>
      <li><strong>8 μops/cycle</strong> - Delivery rate to out-of-order engine</li>
      <li><strong>Port Scheduling</strong> - Pre-assigns likely execution ports</li>
      <li><strong>Dependency Tracking</strong> - Identifies register dependencies</li>
    </ul>
    <p>Now these μops are ready for register renaming and out-of-order execution!</p>
    <p>The frontend has transformed 10 bytes of raw x86 code into 4 precisely scheduled micro-operations.</p>
  </div>
</div>

<div class="story-section" data-section="10">
  <div class="content-panel">
    <h2>Register Renaming: Eliminating False Dependencies</h2>
    <p>Before out-of-order execution can begin, the CPU must solve the register reuse problem. x86 only has 16 architectural registers, but our loop reuses RAX constantly!</p>
    <h3>The Problem:</h3>
    <pre><code>mov rax, [rax+8]    ; RAX depends on previous RAX
test eax, eax       ; Depends on the load above  
cmp eax, esi        ; Also depends on the load
mov rax, [rax+8]    ; Next iteration - false dependency!</code></pre>
    <h3>The Solution - Physical Register File:</h3>
    <ul>
      <li><strong>168 Physical Registers</strong> - vs 16 architectural</li>
      <li><strong>Register Alias Table (RAT)</strong> - Maps logical → physical</li>
      <li><strong>Free List</strong> - Tracks available physical registers</li>
      <li><strong>Retirement Map</strong> - For precise exception handling</li>
    </ul>
    <h3>Renaming Our Loop:</h3>
    <ul>
      <li><code>RAX</code> (iteration 1) → <code>P45</code></li>
      <li><code>RAX</code> (iteration 2) → <code>P72</code></li>
      <li><code>RAX</code> (iteration 3) → <code>P103</code></li>
    </ul>
    <p>Now multiple loop iterations can execute simultaneously without false dependencies!</p>
  </div>
</div>

<div class="story-section" data-section="11">
  <div class="content-panel">
    <h2>Reservation Stations: The Heart of OoO</h2>
    <p>The reservation stations are where the CPU's out-of-order magic happens. These structures hold instructions until their operands are ready, then dispatch them to available execution units.</p>
    <h3>Scheduler Complexity (97 entries total):</h3>
    <ul>
      <li><strong>Integer Scheduler</strong> - ALU, branch, LEA operations</li>
      <li><strong>Memory Scheduler</strong> - 70 load + 56 store entries</li>
      <li><strong>FP/SIMD Scheduler</strong> - Floating point operations</li>
    </ul>
    <h3>Our Loop's Challenge:</h3>
    <ul>
      <li><strong>Data Dependencies</strong> - Each load depends on the previous</li>
      <li><strong>Memory Disambiguation</strong> - Are these addresses safe to reorder?</li>
      <li><strong>Speculative Execution</strong> - Execute before we know if branches are taken</li>
      <li><strong>Resource Conflicts</strong> - Only 2 load ports, but we need many loads</li>
    </ul>
    <p>Watch as instructions wait for operands while the CPU speculatively executes ahead...</p>
  </div>
</div>

<div class="story-section" data-section="12">
  <div class="content-panel">
    <h2>Execution Ports: Where Work Gets Done</h2>
    <p>Golden Cove has 12 execution ports, each capable of different operations. The scheduler must carefully assign μops to ports based on availability and capability.</p>
    <h3>Port Assignment for Our Loop:</h3>
    <ul>
      <li><strong>Port 2/3</strong> - LOAD [rax+0] (node->data)</li>
      <li><strong>Port 0/1/5/6</strong> - CMP (compare with target)</li>
      <li><strong>Port 6</strong> - JE (conditional branch)</li>
      <li><strong>Port 2/3</strong> - LOAD [rax+8] (node->next)</li>
    </ul>
    <h3>The Bottleneck Reveals Itself:</h3>
    <ul>
      <li><strong>Memory Bound</strong> - Only 2 load ports vs many needed loads</li>
      <li><strong>Dependency Chain</strong> - Each iteration waits for previous memory access</li>
      <li><strong>Cache Misses</strong> - Random access pattern defeats caches</li>
      <li><strong>Branch Misprediction</strong> - When do we find our target?</li>
    </ul>
    <p>Despite having 12 execution ports, we're limited by memory latency and dependencies...</p>
  </div>
</div>

<div class="story-section" data-section="13">
  <div class="content-panel">
    <h2>Memory Hierarchy: The Performance Cliff</h2>
    <p>Our linked list traversal reveals the brutal reality of memory latency. Each node access might trigger a cascade of cache misses, turning a 2-cycle compare into a 300-cycle memory stall.</p>
    <h3>Cache Performance for Linked Lists:</h3>
    <ul>
      <li><strong>L1D Cache</strong> - 32KB, 4-5 cycles, likely MISS (random access)</li>
      <li><strong>L2 Cache</strong> - 1.25MB, 12-14 cycles, likely MISS (poor locality)</li>
      <li><strong>L3 Cache</strong> - 30MB, ~40 cycles, maybe HIT (depends on working set)</li>
      <li><strong>DRAM</strong> - 64GB, ~300 cycles, definitely HIT (eventually)</li>
    </ul>
    <h3>Why Prefetchers Fail Here:</h3>
    <ul>
      <li><strong>No Spatial Locality</strong> - Nodes scattered across memory</li>
      <li><strong>No Temporal Locality</strong> - Each node accessed once</li>
      <li><strong>Irregular Pattern</strong> - Stream prefetcher can't help</li>
      <li><strong>Dependent Loads</strong> - Can't prefetch until we know next address</li>
    </ul>
    <p>This is why cache-friendly algorithms matter so much for performance...</p>
  </div>
</div>

<div class="story-section" data-section="14">
  <div class="content-panel">
    <h2>TLB Pressure and Page Walk Overhead</h2>
    <p>Our scattered linked list nodes create another problem: TLB pressure. Each node might live on a different memory page, requiring address translation.</p>
    <h3>Address Translation Hierarchy:</h3>
    <ul>
      <li><strong>L1 DTLB</strong> - 64 entries (4KB pages), 32 entries (2MB pages)</li>
      <li><strong>L2 STLB</strong> - 1536 entries, shared I/D</li>
      <li><strong>Page Walker</strong> - 4-level page table walk (up to 4 memory accesses)</li>
    </ul>
    <h3>TLB Miss Cost Analysis:</h3>
    <ul>
      <li><strong>TLB Hit</strong> - 0 cycles (parallel with cache lookup)</li>
      <li><strong>L2 STLB Hit</strong> - ~7 cycles additional</li>
      <li><strong>Page Walk</strong> - 100+ cycles (multiple DRAM accesses)</li>
      <li><strong>Huge Pages</strong> - 2MB pages reduce TLB pressure 512x</li>
    </ul>
    <p>For data structures with poor locality, TLB misses can double the effective memory latency...</p>
  </div>
</div>

<div class="story-section" data-section="15">
  <div class="content-panel">
    <h2>Cache Coherency and MESI Protocol</h2>
    <p>Even though our linked list runs on a single core, cache coherency protocols still impact performance through invalidation traffic and false sharing.</p>
    <h3>MESI State Transitions:</h3>
    <ul>
      <li><strong>Modified (M)</strong> - Cache line dirty, this core has exclusive access</li>
      <li><strong>Exclusive (E)</strong> - Cache line clean, this core has exclusive access</li>
      <li><strong>Shared (S)</strong> - Cache line clean, multiple cores may have copies</li>
      <li><strong>Invalid (I)</strong> - Cache line not present or invalid</li>
    </ul>
    <h3>Performance Implications:</h3>
    <ul>
      <li><strong>Cache Line Size</strong> - 64 bytes means false sharing possible</li>
      <li><strong>Coherency Traffic</strong> - RFO (Request For Ownership) messages</li>
      <li><strong>Store Overhead</strong> - Invalidation of other caches required</li>
      <li><strong>NUMA Effects</strong> - Cross-socket latency penalties</li>
    </ul>
    <p>Understanding MESI helps explain why concurrent data structures are so challenging to optimize...</p>
  </div>
</div>

<div class="story-section" data-section="16">
  <div class="content-panel">
    <h2>Performance Analysis & Optimization</h2>
    <p>Let's analyze the complete performance picture of our linked list traversal and explore optimization strategies that work with, not against, the microarchitecture.</p>
    <h3>Performance Breakdown (per iteration):</h3>
    <ul>
      <li><strong>Useful Work</strong> - 2-3 cycles (compare + branch)</li>
      <li><strong>Memory Stalls</strong> - 15-300 cycles (cache/TLB misses)</li>
      <li><strong>Branch Misprediction</strong> - 15-20 cycles (when target found)</li>
      <li><strong>Overall IPC</strong> - ~0.1-0.3 (severely memory bound)</li>
    </ul>
    <h3>Intel VTune Analysis Categories:</h3>
    <ul>
      <li><strong>Backend Bound</strong> - 85% (memory stalls dominate)</li>
      <li><strong>Memory Bound</strong> - 80% (DRAM latency)</li>
      <li><strong>Bad Speculation</strong> - 8% (branch mispredicts)</li>
      <li><strong>Retiring</strong> - 7% (actual useful work!)</li>
    </ul>
    <h3>Optimization Strategies:</h3>
    <ul>
      <li><strong>Algorithmic</strong> - B+ trees, skip lists for better locality</li>
      <li><strong>Software Prefetch</strong> - __builtin_prefetch(current->next)</li>
      <li><strong>Data Layout</strong> - Array-of-structs vs struct-of-arrays</li>
      <li><strong>Cache Blocking</strong> - Process data in cache-sized chunks</li>
    </ul>
    <p>Understanding microarchitecture reveals why some optimizations work and others don't!</p>
  </div>
</div>