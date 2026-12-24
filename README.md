
# Book Shelf App

## State as a Snapshot

Given code:
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  alert(count);
}

### Answer:

প্রথমবার Button Click করলে alert-এ 0 দেখাবে।

কিন্তু পেজে count-এর মান 1 দেখাবে।

কারণ React-এর State একটি Snapshot হিসেবে কাজ করে।

Button Click করার সময় count-এর বর্তমান মান 0 থাকে।
setCount(count + 1) নতুন State হিসেবে 1 সেট করার
অনুরোধ করে। কিন্তু বর্তমান Event Handler-এর মধ্যে
count-এর মান পরিবর্তন হয় না।

তাই alert(count) পুরোনো মান 0 দেখায়।
এরপর React পুনরায় Render করলে পেজে নতুন মান 1 দেখা যায়।




# Book Shelf App

## State as a Snapshot

প্রথমবার Button Click করলে alert-এ 0 দেখাবে,
কিন্তু পেজে 1 দেখাবে।

কারণ setCount(count + 1) নতুন State নির্ধারণ
করলেও বর্তমান Event Handler-এর মধ্যে count-এর
পুরোনো মান 0-ই থাকে।

React পরবর্তী Render-এ নতুন মান 1 দেখায়।

