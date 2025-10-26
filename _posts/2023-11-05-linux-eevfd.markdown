---
layout: post
title:  "The new Linux EEVDF scheduler"
date:   2023-11-05 19:00:00 +1000
categories: linux
---

Linux 6.6 was tagged at the end of October 2023, it's been just over a week, one of the major changes is the Earliest Eligable Deadline First (EEVDF) scheduler that replace the Completely Fair Scheduler (CFS), the CFS has been a part of Linux for the last 16 years.

The EEVFD algorithm isn't new [the paper](https://dl.acm.org/doi/10.5555/890606) describing the algorithm was published in 1995 by [I. Stoica](https://dl.acm.org/profile/81100294250) and [Hussein M S Abdel-Wahab](https://dl.acm.org/profile/81100094075), it goes into a lot of detail however my goal is to simplify the algorithm into something easier to understand and compare it to the CFS algorithm.

There are many parts to scheduling processes and threads, I'm going to simplifying a lot of concepts and skipping over things which some people might feel are relevant, for this we will assume that EEVFD and CFS schedulers work with per CPU core queues of threads with a thread only existing on a single core/queue, the movement of these threads between queues is outside the scope of this post. (In reality there are scheduling groups which allow more control then just at a per-thread level)

Not all threads are created equally some threads might have a higher priority then other threads, for example you might want threads in your vim instance to run at a higher priority so that it is more responsive, while you have a download you have running in the background that you run at a lower priority as it doesn't matter much if it doesn't get much CPU time when there is high amounts of load. Unix (and Linux) uses a concept of Niceness value to indicate how nice one thread/process is to other threads/processes on the same system, when one thread is nicer then another thread it requires less CPU time allow the other thread to consume more time which have lower niceness values. The default niceness is 0 and can down to -20 which is the highest priority and up to 19 which is the lowest priority.

Niceness values inside both the CFS and EEVDF convert into weights 

<!-- https://jsfiddle.net/cuegjz0p/90/ -->

```cpp
const int sched_prio_to_weight[40] = {
 /* -20 */     88761,     71755,     56483,     46273,     36291,
 /* -15 */     29154,     23254,     18705,     14949,     11916,
 /* -10 */      9548,      7620,      6100,      4904,      3906,
 /*  -5 */      3121,      2501,      1991,      1586,      1277,
 /*   0 */      1024,       820,       655,       526,       423,
 /*   5 */       335,       272,       215,       172,       137,
 /*  10 */       110,        87,        70,        56,        45,
 /*  15 */        36,        29,        23,        18,        15,
};
```
<style>
.bar
{
    height: 100px;
    float: left;
}
</style>

### Two proccesses
<div class="weight-queue" data-num-entities="2">
</div>

### Four processes
<div class="weight-queue" data-num-entities="4">
</div>


<script>
const prio_to_weight = [
  /* -20 */
  88761, 71755, 56483, 46273, 36291,
  /* -15 */
  29154, 23254, 18705, 14949, 11916,
  /* -10 */
  9548, 7620, 6100, 4904, 3906,
  /*  -5 */
  3121, 2501, 1991, 1586, 1277,
  /*   0 */
  1024, 820, 655, 526, 423,
  /*   5 */
  335, 272, 215, 172, 137,
  /*  10 */
  110, 87, 70, 56, 45,
  /*  15 */
  36, 29, 23, 18, 15,
];

const colors = ['mediumpurple', '#080B98', 'red', 'green', '#888866'];

const queues = document.querySelectorAll('.weight-queue');
for (var qidx = 0; qidx < queues.length; qidx++) {
  const holder = queues[qidx];
  const boxesDiv = document.createElement('div');
  holder.appendChild(boxesDiv);
  const numEntities = parseInt(holder.getAttribute('data-num-entities'));
  const boxes = [];
  const sliders = [];

  var update = function() {
    var sum = 0;
    var priorities = [];
    for (var i = 0; i < sliders.length; i++) {
      priorities[i] = prio_to_weight[parseInt(sliders[i].value) + 20];
      sum += priorities[i];
    }

    for (var i = 0; i < sliders.length; i++) {
      var bar = boxes[i];
      const percent = (priorities[i] / sum) * 100
      bar.style.width = percent + '%';;
      sliders[i].nextElementSibling.value = 'Nice: ' + sliders[i].value + ' (' + Math.round(percent) + '%)'
    }
  }
  for (var i = 0; i < numEntities; i++) {
    let box = document.createElement("div");
    box.className = 'bar';
    box.id = 'box' + i + 'bar';
    box.style.background = colors[i];
    boxesDiv.appendChild(box);
    boxes.push(box);
  }

  holder.appendChild(document.createElement('br'));
  const slidersDiv = document.createElement('div');
  holder.appendChild(slidersDiv);



  for (var i = 0; i < numEntities; i++) {
    let input = document.createElement("input");
    input.setAttribute('type', 'range');
    input.setAttribute('min', '-20');
    input.setAttribute('max', '19');
    input.setAttribute('value', '0');
    input.className = 'slider';
    input.id = 'box' + i;
    input.addEventListener('change', update, false);
    input.addEventListener('input', update, false);
    input.style.accentColor = colors[i];
    slidersDiv.appendChild(input);
    slidersDiv.appendChild(document.createElement('output'));
    slidersDiv.appendChild(document.createElement('br'));
    sliders.push(input);
  }


  update();
}
</script>

## Notes

* Many things described are under full load, in reality many threads are blocked waiting for something to happen