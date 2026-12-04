<#import "commons.ftlh" as c>
<@c.page>
    <form method="post">
        <label for="content">Notice</label>
        <textarea id="content" name="content">${noticeForm.content!}</textarea>
        <@c.error "noticeForm.content"/>
        <button type="submit">Add</button>
    </form>
</@c.page>
