class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function addTwoNumbers(
  l1: ListNode | null,
  l2: ListNode | null,
): ListNode | null {
  let dummyhead = new ListNode(0);
  let current = dummyhead;

  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const value1 = l1 !== null ? l1.val : 0;
    const value2 = l2 !== null ? l2.val : 0;

    const sum = value1 + value2 + carry;

    carry = Math.floor(sum / 10);
    const newnode = new ListNode(sum % 10);
    current.next = newnode;
    current = current.next;

    if (l1 !== null) l1 = l1.next;
    if (l2 !== null) l2 = l2.next;
  }

  return dummyhead.next;
}
