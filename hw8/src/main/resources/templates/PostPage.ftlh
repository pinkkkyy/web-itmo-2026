<#import "commons.ftlh" as c>
<@c.page>
    <@c.post post=post/>
    <section id="comments">
        <h2>Comments</h2>
        <#list post.comments as comment>
            <article>
                <div>${comment.user.login}, ${comment.creationTime}</div>
                <div class="body">${comment.text}</div>
            </article>
        </#list>
        <#if user??>
            <form method="post">
                <label for="text">Comment</label>
                <textarea id="text" name="text">${commentForm.text!}</textarea>
                <@c.error "commentForm.text"/>
                <button type="submit">Add comment</button>
            </form>
        </#if>
    </section>
</@c.page>
