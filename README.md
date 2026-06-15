# Message Queue Demonstration

A simple educational project that demonstrates how message queues work in distributed systems.

## Overview

This project illustrates the core concepts of message queuing with three main components:

### 1. **Queue** 
A FIFO (First-In-First-Out) data structure that stores messages waiting to be processed. Messages are added to the back and retrieved from the front.

### 2. **Producer** 
Simulates a system or user creating tasks/requests and adding them to the queue. In real-world applications, producers could be web requests, API calls, or any source of work.

### 3. **Worker** 
Continuously monitors the queue, picks up messages one by one, and processes them. The worker processes messages sequentially, preventing system overload.

## Why Use a Message Queue?

- **Load Management**: Handles sudden spikes of incoming requests without crashing
- **Sequential Processing**: Ensures messages are processed one by one in order
- **Decoupling**: Separates request creation from processing
- **Scalability**: Can add multiple workers to process messages faster

## Project Structure

```
.
├── app.js           # Main application with Queue, Producer, and Worker classes
├── package.json     # Project metadata and dependencies
└── README.md        # This file
```

## Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies (if any):
   ```bash
   npm install
   ```

## Usage

Run the application:

```bash
npm start
```

Or directly with Node.js:

```bash
node app.js
```

## How It Works

1. **Queue Creation**: A `MessageQueue` instance is created
2. **Producer Action**: Adds multiple messages to the queue
3. **Worker Processing**: Picks up messages and processes them (3 seconds per message)
4. **Continuous Loop**: Worker keeps processing until the queue is empty

### Sample Output

```
📨 PRODUCER: Adding X messages to the queue...

➕ Message 1 added to queue
➕ Message 2 added to queue
...

🤖 WORKER STARTED - Waiting for messages...

✅ Worker picked: Message 1
📦 Queue size after pickup: X-1
⏳ Processing Message 1...
✨ Completed: Message 1
```

## Classes

### MessageQueue
- `add(message)` - Add a message to the queue
- `remove()` - Remove and return the first message
- `size()` - Get current queue length
- `isEmpty()` - Check if queue is empty

### Producer
- `produceMessages(count)` - Add multiple messages to the queue

### Worker
- `start()` - Begin processing messages
- `processNext()` - Process the next message in the queue

## Learning Outcomes

After studying this project, you'll understand:
- How FIFO queues work
- The producer-consumer pattern
- Asynchronous task processing
- Basic concurrency concepts
- Why message queues are crucial in distributed systems

## License

ISC
