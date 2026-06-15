/**
 * ============================================================================
 * SIMPLE MESSAGE QUEUE DEMONSTRATION
 * ============================================================================
 * 
 * This program demonstrates how a message queue works with three main components:
 * 
 * 1. QUEUE: A data structure (like a line at a store) that holds messages waiting
 *    to be processed. Messages are added to the back and picked from the front.
 * 
 * 2. PRODUCER: A function that creates and adds messages to the queue. In real
 *    applications, this simulates incoming requests or tasks from users/systems.
 * 
 * 3. WORKER: A function that continuously picks messages from the queue and
 *    processes them one by one. This prevents the system from being overloaded
 *    when many requests arrive at the same time.
 * 
 * WHY USE A QUEUE?
 * - When many requests arrive simultaneously, the system can't process them all
 *   at once. A queue stores them in order and processes them one by one.
 * - The worker can work at its own pace without losing any messages.
 * - The system remains stable and doesn't crash under heavy load.
 * 
 * ============================================================================
 */

// ============================================================================
// STEP 1: CREATE A SIMPLE QUEUE
// ============================================================================

class MessageQueue {
  constructor() {
    this.messages = [];
  }

  // Add a message to the back of the queue
  add(message) {
    this.messages.push(message);
  }

  // Remove and return the first message from the queue
  remove() {
    if (this.messages.length > 0) {
      return this.messages.shift();
    }
    return null;
  }

  // Get the number of messages waiting in the queue
  size() {
    return this.messages.length;
  }

  // Check if the queue is empty
  isEmpty() {
    return this.messages.length === 0;
  }
}

// ============================================================================
// STEP 2: CREATE A WORKER
// ============================================================================

class Worker {
  constructor(queue) {
    this.queue = queue;
    this.isProcessing = false;
  }

  // Start processing messages from the queue
  start() {
    console.log("\n🤖 WORKER STARTED - Waiting for messages...\n");
    this.processNext();
  }

  // Process the next message in the queue
  processNext() {
    // If worker is already processing or queue is empty, wait and try again
    if (this.isProcessing || this.queue.isEmpty()) {
      // Try again after a short delay
      console.log("=============================================");
      setTimeout(() => this.processNext(), 100);
      return;
    }

    // Pick the first message from the queue
    const message = this.queue.remove();

    if (message) {
      this.isProcessing = true;
      console.log(`✅ Worker picked: ${message}`);
      console.log(`📦 Queue size after pickup: ${this.queue.size()}`);
      console.log(`⏳ Processing ${message}...`);

      // Simulate processing time (3 seconds as per requirement)
      setTimeout(() => {
        console.log(`✨ Completed: ${message}`);
        console.log(`📦 Queue size after completion: ${this.queue.size()}\n`);
        
        this.isProcessing = false;
        
        // Process the next message
        this.processNext();
      }, 3000);
    } else {
      // If queue is empty, try again after a delay
      setTimeout(() => this.processNext(), 100);
    }
  }
}

// ============================================================================
// STEP 3: CREATE A PRODUCER
// ============================================================================

class Producer {
  constructor(queue) {
    this.queue = queue;
  }

  // Add multiple messages to the queue (simulating incoming requests)
  produceMessages(count) {
    console.log(`📨 PRODUCER: Adding ${count} messages to the queue...\n`);
    
    for (let i = 1; i <= count; i++) {
      const message = `Message ${i}`;
      this.queue.add(message);
      console.log(`➕ ${message} added to queue`);
    }

    console.log(`\n📊 Total messages in queue: ${this.queue.size()}\n`);
  }
}

// ============================================================================
// STEP 4: MAIN EXECUTION
// ============================================================================

// Create a new queue
const time = Date.now()/1000;
console.log(time);
const queue = new MessageQueue();

// Create a producer that will add messages to the queue
const producer = new Producer(queue);

// Create a worker that will process messages from the queue
const worker = new Worker(queue);

// Start the worker (it will wait for and process messages)
worker.start();

// Simulate 20 messages arriving almost at the same time
// (they all get added within milliseconds)
producer.produceMessages(20);



/**
 * EXPECTED OUTPUT FLOW:
 * 1. All 20 messages are added to the queue almost immediately
 * 2. Worker picks Message 1 and starts processing (3 seconds)
 * 3. While Message 1 is being processed, other messages wait in the queue
 * 4. After 3 seconds, Message 1 is completed
 * 5. Worker picks Message 2 and the process repeats
 * 6. This continues until all messages are processed
 * 
 * WHAT WE LEARN:
 * - Without a queue, the system would try to process all 20 messages
 *   at the same time, which would overwhelm it.
 * - With a queue, messages are processed in order, one at a time.
 * - The queue keeps growing as messages arrive and shrinks as they're processed.
 */
