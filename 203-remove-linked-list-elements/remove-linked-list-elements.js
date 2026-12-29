/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} val
 * @return {ListNode}
 */
var removeElements = function(head, val) {
    // Create a dummy node pointing to head to handle edge cases where head itself needs removal
    let dummy = new ListNode(0, head);
    let current = dummy;

    while (current.next !== null) {
        if (current.next.val === val) {
            // Skip the node with the target value
            current.next = current.next.next;
        } else {
            // Move forward only if no deletion occurred
            current = current.next;
        }
    }

    return dummy.next;
};