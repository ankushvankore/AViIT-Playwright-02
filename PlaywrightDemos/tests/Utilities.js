/**
 * 
 * @param {import("@playwright/test").Locator} searchLocator 
 * @param {string} searchValue 
 */

export async function selectByValue(searchLocator, searchValue){
    await searchLocator.selectOption(searchValue);
}

/**
 * 
 * @param {import("@playwright/test").Locator} searchLocator 
 * @param {string} searchValue 
 */

export async function selectByText(searchLocator, searchValue){
    await searchLocator.selectOption(searchValue);
}

/**
 * 
 * @param {import("@playwright/test").Locator} searchLocator 
 * @param {number} searchIndex 
 */
export async function selectByIndex(searchLocator, searchIndex) {
    await searchLocator.selectOption({index: searchIndex});
}

/**
 * 
 * @param {import("@playwright/test").Locator} scrollControl 
 */
export async function scrollThePage(scrollControl){
    scrollControl.scrollIntoViewIfNeeded();
}