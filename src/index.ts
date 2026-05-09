import { LinkedList } from "./LinkedList";
import { Stack } from "./Stack";
import { Queue } from "./Queue";
import { linearSearch, bubbleSort } from "./Algos";
const list = new LinkedList<number>();
list.add(10);
list.add(20);
list.display();

const stack = new Stack<string>();
stack.push("A");
stack.push("B");
console.log("Stack Pop:", stack.pop());

const queue = new Queue<number>();
queue.enqueue(1);
queue.enqueue(2);
console.log("Queue Dequeue:", queue.dequeue());

const myNumbers = [5, 2, 9, 1, 5];
console.log("Original:", myNumbers);
console.log("Sorted:", bubbleSort(myNumbers));
console.log("Find 9 at index:", myNumbers.indexOf(9));
