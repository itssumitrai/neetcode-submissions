/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        let p = head;
        let prev = null;
        while (p) {
            let tmp = p.next;
            p.next = prev;
            prev = p
            p = tmp;
        }
        return prev;
    }
}
