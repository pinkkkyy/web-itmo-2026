<#import "commons.ftlh" as c>
<#import "/spring.ftl" as spring>

<@c.page>
    <div class="users datatable">
        <div class="caption">User</div>
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Login</th>
                <th>Created</th>
                <#if user?? && user.admin && !user.disabled><th>Actions</th></#if>
            </tr>
            </thead>
            <tbody>
            <#if users?size==0>
                <tr class="noData">
                    <td colspan="3">
                        No data
                    </td>
                </tr>
            <#else>
                <#assign canManage = user?? && user.admin && !user.disabled>
                <#list users as user>
                <tr>
                    <td class="id">${user.id}</td>
                    <td class="login"><a href="<@spring.url '/user/' + user.id?c/>">${user.login}</a></td>
                    <td class="creationTime">${user.creationTime}</td>
                    <#if canManage>
                        <td>
                            <form method="post" action="<@spring.url '/users'/>">
                                <input type="hidden" name="id" value="${user.id?c}">
                                <input type="hidden" name="disabled" value="${(!user.disabled)?c}">
                                <button type="submit"><#if user.disabled>Enable<#else>Disable</#if></button>
                            </form>
                        </td>
                    </#if>
                </tr>
                </#list>
            </#if>
            </tbody>
        </table>
    </div>
</@c.page>
