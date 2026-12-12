$(function() {
  'use strict'

  $('.content').on('click', '.checkbox', function(){
    var c = $(this).attr('data-checked');
    $(this).attr('data-checked', (c == 'false')? 'true' : 'false');
  });

  if($.urlParam('vehicle') || sessionStorage.getItem('vehicle')) {
    var vehicleCount = ($.urlParam('vehicle'))? $.urlParam('vehicle') : 1;
    vehicleCount = (sessionStorage.getItem('vehicle'))? sessionStorage.getItem('vehicle') : vehicleCount;

    var count = 1;
    while(count < vehicleCount) {
      var ip = $(this).find('.card-vehicle:first-of-type').clone();
      ip.find('.vehicle-num').text($('.vehicle-group').children().length + 1);
      ip.appendTo($('.vehicle-group'));
      count++;
    }
  }

  // function rebuidLastElement(lastElem, parItems) {
  //   var parElem = lastElem.find('.paragraph');
  //   parElem.html('');
  //
  //   while(parItems.length > 0) {
  //     var firstItem = parItems.shift();
  //     parElem.append(firstItem);
  //   }
  //
  //   return lastElem;
  // }

  // function trimLastElement(lastElem, nextContent) {
  //   var parElem = lastElem.find('.paragraph');
  //   var firstElem = nextContent.find('.cont');
  //
  //   if(parElem.length) {
  //     if(!firstElem.length) $('<p class="cont"></p>').prependTo(nextContent);
  //     firstElem = nextContent.find('.cont');
  //
  //     var parContent = new DOMParser().parseFromString(parElem.html(), 'text/html');
  //     var parItems = [...parContent.body.childNodes].map(child => child.outerHTML || child.textContent);
  //
  //     if(parItems.length > 1) {
  //       var parLastItem = parItems.pop();
  //
  //       if(parLastItem.match(/\<span.+\>/) == null) {
  //         var lastWord = parLastItem.split(' ').pop();
  //         var textElem = document.createTextNode(lastWord + ' ');
  //
  //         if(firstElem) firstElem.prepend(textElem);
  //
  //         parLastItem = parLastItem.substring(0, parLastItem.lastIndexOf(' '));
  //         parItems.push(parLastItem);
  //
  //       } else {
  //         console.log('Item is an HTML');
  //         if(firstElem) firstElem.prepend(parLastItem);
  //       }
  //
  //       rebuidLastElement(lastElem, parItems);
  //     }
  //   } else {
  //     lastElem.prependTo(nextContent);
  //   }
  // }


// const maxContentHeight = 1210;
//
// let tempElem = document.createElement('div');
//
// document.querySelectorAll('.page').forEach((pageElem, index) => {
//   let currContent = pageElem.querySelector('.content');
//   let nextContent = pageElem.nextElementSibling && pageElem.nextElementSibling.querySelector('.content');
//   let currContentHeight = currContent.clientHeight;
//   let lastElem = currContent.lastElementChild;
//   let lastElemHeight = lastElem.clientHeight;
//
//   console.log((index + 1) + ': current content height = ' + currContentHeight);
//
//   if(nextContent) {
//     while (currContentHeight > maxContentHeight) {
//       console.log((index + 1) + ': current content height is greater than maximum');
//
//       if((currContentHeight-lastElemHeight) > maxContentHeight) {
//         moveWholeElement(lastElem, nextContent);
//         console.log((index + 1) + ': moving whole element to the next page');
//
//       } else {
//         reduceLastElement(lastElem, nextContent);
//         console.log((index + 1) + ': moving part of element to the next page');
//       }
//
//       currContentHeight = currContent.clientHeight;
//       lastElem = currContent.lastElementChild;
//       lastElemHeight = lastElem.clientHeight;
//
//       console.log(currContentHeight);
//
//       console.log(tempElem.innerHTML);
//     }
//
//     let nextFirstElem = nextContent.querySelector('.cont');
//
//     if(nextFirstElem !== null) {
//       nextFirstElem.appendChild(tempElem);
//
//     } else {
//       nextFirstElem = document.createElement('p');
//       nextFirstElem.innerHTML = tempElem.innerHTML;
//       nextFirstElem.classList.add('cont');
//     }
//
//     nextContent.prepend(nextFirstElem);
//
//     tempElem.innerHTML = ''; // reset temp element
//
//   }
// });
//
// function moveWholeElement(lastElem, nextContent) {
//   const parElem = lastElem.querySelector('.paragraph');
//   const firstElem = nextContent.querySelector('.cont');
//
//   if(firstElem) {
//     parElem.append(firstElem.innerHTML);
//     firstElem.remove();
//   }
//
//   nextContent.prepend(lastElem);
//   return lastElem;
// }
//
// function reduceLastElement(lastElem, nextContent) {
//   let parElem = lastElem.querySelector('.paragraph');
//   let elemHeight = lastElem.clientHeight;
//
//   let parContent = new DOMParser().parseFromString(parElem.innerHTML, 'text/html');
//   let parItems = [...parContent.body.childNodes].map(child => child.outerHTML || child.textContent);
//
//   if(parItems.length > 1) {
//     let parLastItem = parItems.pop();
//     console.log(parLastItem);
//
//     if(parLastItem.match(/\<span.+\>/) == null) {
//       let lastWord, textElem;
//
//       if(parLastItem.split(' ').length < 6) {
//         textElem = document.createTextNode(parLastItem + ' ');
//
//         tempElem.prepend(textElem);
//
//       } else {
//         lastWord = parLastItem.split(' ').pop();
//         textElem = document.createTextNode(lastWord + ' ');
//
//         tempElem.prepend(textElem);
//
//         parLastItem = parLastItem.substring(0, parLastItem.lastIndexOf(' '));
//         parItems.push(parLastItem);
//
//         console.log('Element content has been updated');
//       }
//
//       console.log(parItems.length);
//
//     } else {
//       tempElem.innerHTML = parLastItem + tempElem.innerHTML;
//       console.log('Item is an HTML');
//     }
//
//     let parNewElem = document.createElement('div');
//
//     while(parItems.length > 0) {
//       let item = parItems.shift();
//       if(item.match(/\<span.+\>/) == null) parNewElem.appendChild(document.createTextNode(item + ' '));
//       else parNewElem.innerHTML += item;
//     }
//
//     parElem.innerHTML = parNewElem.innerHTML;
//
//   } else {
//     let lastWord, textElem;
//     let parLastItem = parItems[0].split(' ');
//
//     lastWord = parLastItem.pop();
//     textElem = document.createTextNode(lastWord + ' ');
//     tempElem.prepend(textElem);
//
//     parLastItem = parItems[0].substring(0, parItems[0].lastIndexOf(' '));
//
//   }
//
//   return lastElem;
// }

  // $('.page').each(function(index, pageElem) {
  //   var currContent = $(pageElem).find('.content');
  //   var currContentHeight = currContent.innerHeight();
  //   var nextContent = $(pageElem).next().find('.content');
  //
  //   var lastElem = currContent.children().last();
  //   var lastElemHeight = lastElem.innerHeight();
  //
  //   if(nextContent.length) {
  //     while(currContentHeight > maxContentHeight) {
  //       console.log((index+1) + ': contentHeight = ' + currContentHeight);
  //       console.log((index+1) + ': contentHeight-lastElHeight = ' + (currContentHeight-lastElemHeight));
  //
  //       if((currContentHeight-lastElemHeight) > maxContentHeight) {
  //         console.log((index+1) + ': moving whole last element to next page');
  //         moveWholeElement(lastElem, nextContent);
  //       } else {
  //         trimLastElement(lastElem, nextContent);
  //
  //         currContentHeight = currContent.innerHeight();
  //         if(currContentHeight < maxContentHeight) break;
  //       }
  //
  //       currContentHeight = currContent.innerHeight();
  //       lastElem = currContent.children().last();
  //       lastElemHeight = lastElem.innerHeight();
  //
  //       console.log((index+1) + ': contentHeight before loop = ' + currContentHeight);
  //       console.log((index+1) + ': lastElem before loop = ' + lastElem);
  //       console.log((index+1) + ': lastElemHeight before loop = ' + lastElemHeight);
  //     }
  //   }
  //
  //   // if(nextContent.length) {
  //   //
  //   //   while(contentHeight > maxContentHeight) {
  //   //     console.log('contentHeight: ' + contentHeight);
  //   //     console.log('contentHeight - lastElHeiht: ' + (contentHeight - lastElHeight));
  //   //
  //   //     if((contentHeight - lastElHeight) > maxContentHeight) {
  //   //       console.log((index+1) + ': Moving whole element to next page');
  //   //       moveWholeElement($(this));
  //   //
  //   //     } else {
  //   //       // this will slice last element to move to next page
  //   //       console.log(parEl);
  //   //
  //   //       if(parEl.length) {
  //   //         var parContent = new DOMParser().parseFromString(parEl.html(), 'text/html');
  //   //         var parItems = [...parContent.body.childNodes].map(child => child.outerHTML || child.textContent);
  //   //
  //   //         const newDiv = document.createElement('div');
  //   //         newDiv.classList.add('d-inline-block','position-absolute', 'invisible');
  //   //         document.body.appendChild(newDiv);
  //   //
  //   //         console.log('--The last element will get split word by word to move to next page--');
  //   //
  //   //         //console.log(parItems[6]);
  //   //
  //   //         if(parItems.length > 1) {
  //   //           console.log('---The last element does have html element included---');
  //   //
  //   //           var parLastItem = parItems.pop();
  //   //
  //   //           if(parLastItem.match(/\<span.+\>/) == null) {
  //   //             var lastWord = parLastItem.split(' ').pop();
  //   //             var textElem = document.createTextNode(lastWord + ' ');
  //   //             newDiv.prepend(textElem);
  //   //
  //   //             parLastItem = parLastItem.substring(0, parLastItem.lastIndexOf(' '));
  //   //             parItems.push(parLastItem);
  //   //
  //   //           } else {
  //   //
  //   //           }
  //   //
  //   //           parEl.html('');
  //   //           for(var a = 0; a < parItems.length; a++) {
  //   //             $(parItems[a]).append(parEl);
  //   //           }
  //   //
  //   //           contentHeight = $(this).find('.content').innerHeight();
  //   //
  //   //
  //   //
  //   //           for(var i = 0; i < parItems.length; i++) {
  //   //             var poppedItem = parItems.pop();
  //   //
  //   //
  //   //             if(!isSpan) {
  //   //               var wordItems = poppedItem.split(' ');
  //   //
  //   //               for(var s = 0; s < wordItems.length; s++) {
  //   //                 if(newDiv.clientWidth < 840) {
  //   //                   var lastWord = wordItems.pop();
  //   //                   var newText = document.createTextNode(lastWord + ' ');
  //   //                   newDiv.prepend(newText);
  //   //
  //   //                   var txtItem = poppedItem.split(' ');
  //   //                   var txtItemUpdated = txtItem.slice(0, wordItems.length);
  //   //
  //   //                   parEl.html('');
  //   //                   for(var c = 0; c < txtItemUpdated.length; c++) {
  //   //                     parEl.append(txtItemUpdated[c] + ' ');
  //   //                   }
  //   //
  //   //                   contentHeight = $(this).find('.content').innerHeight();
  //   //                   nextContent = $(this).next().find('.content');
  //   //                   nextFirstContent = nextContent.find('.cont');
  //   //
  //   //                   if(contentHeight < maxContentHeight) {
  //   //
  //   //                     // texts will now add to the next page
  //   //                     if(nextFirstContent.length) nextFirstContent.prepend(newDiv.innerHTML);
  //   //                     else $('<p class="cont">' + newDiv.innerHTML + '</p>').prependTo(nextContent);
  //   //
  //   //                     newDiv.innerHTML = '';
  //   //                     console.log('Text is now appended in the next page - not full');
  //   //
  //   //                     break;
  //   //                   }
  //   //
  //   //                 } else {
  //   //                   var txtItem = poppedItem.split(' ');
  //   //                   var txtItemUpdated = txtItem.slice(0, wordItems.length);
  //   //
  //   //                   parEl.html('');
  //   //                   for(var c = 0; c < txtItemUpdated.length; c++) {
  //   //                     parEl.append(txtItemUpdated[c] + ' ');
  //   //                   }
  //   //
  //   //                   contentHeight = $(this).find('.content').innerHeight();
  //   //                   nextContent = $(this).next().find('.content');
  //   //                   nextFirstContent = nextContent.find('.cont');
  //   //
  //   //                   // texts will now add to the next page
  //   //                   if(nextFirstContent.length) nextFirstContent.prepend(newDiv.innerHTML);
  //   //                   else $('<p class="cont">' + newDiv.innerHTML + '</p>').prependTo(nextContent);
  //   //
  //   //                   newDiv.innerHTML = '';
  //   //
  //   //                   console.log('Text is now appended in the next page');
  //   //
  //   //                   break;
  //   //                 }
  //   //               }
  //   //             } else {
  //   //               if(newDiv.clientWidth < 840) {
  //   //                 $(poppedItem).prependTo(newDiv);
  //   //
  //   //
  //   //               } else { parItems.push(poppedItem); }
  //   //             }
  //   //           }
  //   //         } else {
  //   //
  //   //           console.log('The last element only have text');
  //   //           var wordItems = parItems[0].split(' ');
  //   //
  //   //           for(var i = 0; i < wordItems.length; i++) {
  //   //             if(newDiv.clientWidth < 840) {
  //   //               var lastWord = wordItems.pop();
  //   //               var newText = document.createTextNode(lastWord + ' ');
  //   //
  //   //               newDiv.prepend(newText);
  //   //             } else {
  //   //               var paragraphItem = parItems[0].split(' ');
  //   //               var paragraphUpdated = paragraphItem.slice(0, wordItems.length);
  //   //
  //   //               console.log('Last element is now been sliced');
  //   //
  //   //               parEl.html('');
  //   //               for(var a = 0; a < paragraphUpdated.length; a++) {
  //   //                 parEl.append(paragraphUpdated[a] + ' ');
  //   //               }
  //   //
  //   //               // texts will now add to the next page
  //   //               if(newDiv.innerHTML != '') {
  //   //                 nextFirstContent.prepend(newDiv.innerHTML);
  //   //                 newDiv.innerHTML = '';
  //   //
  //   //                 console.log('Text is now appended in the next page');
  //   //               }
  //   //
  //   //               contentHeight = $(this).find('.content').innerHeight();
  //   //               console.log('Updated content height of psge ' + (index+1));
  //   //
  //   //               if(contentHeight < maxContentHeight) {
  //   //                 console.log('Moving to next page');
  //   //                 break;
  //   //               }
  //   //             }
  //   //           }
  //   //         }
  //   //       // this will move last element to next page
  //   //       } else { lastEl.prependTo(nextContent); }
  //   //     }
  //   //
  //   //     contentHeight = $(this).find('.content').innerHeight();
  //   //     nextContent = $(this).next().find('.content');
  //   //     nextFirstContent = nextContent.find('.cont');
  //   //
  //   //     lastEl = $(this).find('.content').children().last();
  //   //     lastElHeight = lastEl.innerHeight();
  //   //     parEl = lastEl.find('.paragraph');
  //   //
  //   //     console.log('contentHeight: ' + contentHeight);
  //   //   }
  //   // }
  //
  //   // if(nextContent.length > 0) {
  //   //   while(contentHeight > 1200) {
  //   //
  //   //     nextFirstContent = nextContent.find('.cont');
  //   //
  //   //     if((contentHeight - lastElHeight) > 1200) {
  //   //       if(nextFirstContent.length > 0) {
  //   //         parEl.append(nextFirstContent.html());
  //   //         nextFirstContent.remove();
  //   //       }
  //   //       lastEl.prependTo(nextContent);
  //   //       //console.log('greater than 1200');
  //   //     } else {
  //   //       //console.log('lesser than 1200');
  //   //
  //   //       if(parEl.length == 0) {
  //   //         if(nextFirstContent.length > 0) {
  //   //           parEl.append(nextFirstContent.html());
  //   //           nextFirstContent.remove();
  //   //         }
  //   //         lastEl.prependTo(nextContent);
  //   //         //console.log('no paragraph');
  //   //       } else {
  //   //
  //   //         //console.log('have paragraph');
  //   //
  //   //         var parContent = new DOMParser().parseFromString(parEl.html(), 'text/html');
  //   //         var parItems = [...parContent.body.childNodes].map(child => child.outerHTML || child.textContent);
  //   //
  //   //         //console.log(parItems.length);
  //   //
  //   //         if(parItems.length > 1) {
  //   //           var popItem = parItems.pop();
  //   //           //console.log(parItems.length);
  //   //           //console.log('parItems > 1');
  //   //
  //   //           if(popItem.match(/\<span.+\>/)) { // check if item is html or text
  //   //             if(nextFirstContent.length > 0) {
  //   //               nextFirstContent.prepend(popItem);
  //   //             } else {
  //   //               if(lastElTag == 'p') nextContent.prepend('<p class="cont">' + popItem + '</p>');
  //   //             }
  //   //           } else {
  //   //             //console.log(popItem.split(' ').length);
  //   //             var popWord = popItem.split(' ').pop();
  //   //             //console.log(popItem.split(' ').length);
  //   //
  //   //             if(nextFirstContent.length > 0) nextFirstContent.prepend(popWord + ' ');
  //   //             else nextContent.prepend('<p class="cont">' + popWord + '</p>');
  //   //
  //   //             var popLastIndex = popItem.lastIndexOf(' ');
  //   //             var popNewItem = popItem.substring(0, popLastIndex);
  //   //
  //   //             parItems.push(popNewItem);
  //   //             //console.log(parItems.length);
  //   //
  //   //             // parEl.html('');
  //   //             // for(var i = 0; i < parItems.length; i++) {
  //   //             //   parEl.append(parItems[i]);
  //   //             // }
  //   //           }
  //   //
  //   //         } else {
  //   //           var popWord = parItems[0].split('\n').pop();
  //   //           //console.log(popWord);
  //   //
  //   //           var popLastIndex = parItems[0].lastIndexOf(' ');
  //   //           var updatedPar = parItems[0].substring(0, popLastIndex);
  //   //
  //   //           parEl.text(updatedPar);
  //   //
  //   //           if(nextFirstContent.length > 0) nextFirstContent.prepend(popWord + ' ');
  //   //           else nextContent.prepend('<p class="cont">' + popWord + '</p>');
  //   //         }
  //   //       }
  //   //     }
  //   //
  //   //     contentHeight = 1000; //$(this).find('.content').innerHeight();
  //   //     console.log('--------' + contentHeight);
  //   //   }
  //   // }
  // });
});
